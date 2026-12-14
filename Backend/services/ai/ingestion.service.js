import crypto from "crypto";
import { KnowledgeDocument } from "../../models/knowledgeDocument.model.js";
import { KnowledgeChunk } from "../../models/knowledgeChunk.model.js";
import { embedTexts, DEFAULT_EMBEDDING_MODEL, DEFAULT_EMBEDDING_VERSION } from "./aiClient.service.js";
import {
  createTask,
  acquireTask,
  releaseTaskForContinuation,
  completeTask,
  failTask,
} from "./taskQueue.service.js";

const CHUNK_CHAR_SIZE = 2400; // ~600 tokens
const CHUNK_CHAR_OVERLAP = 400; // ~100 tokens
const MAX_CHUNKS_PER_INVOCATION = 15;

export function computeContentHash(text) {
  return crypto.createHash("sha256").update(String(text || "")).digest("hex");
}

export function normalizeText(text) {
  return String(text || "")
    .replace(/\r\n/g, "\n")
    .replace(/[ \t]+/g, " ")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

/**
 * Structure-aware chunking for syllabi and general documents.
 */
export function chunkDocumentText(rawText, { sourceType = "syllabus", domain = "" } = {}) {
  const text = normalizeText(rawText);
  if (!text) return [];

  const chunks = [];
  if (sourceType === "syllabus") {
    // Split on Unit / Module / Subject / Semester headings while preserving headers
    const sections = text.split(/\n(?=(?:UNIT|Unit|MODULE|Module|SUBJECT|Subject|SEMESTER|Semester)\b[^\n]{0,80})/);
    let currentSubject = "";
    let currentUnit = "";

    for (const section of sections) {
      const firstLine = section.split("\n")[0] || "";
      if (/^(?:SUBJECT|Subject)\b/i.test(firstLine)) currentSubject = firstLine.trim().slice(0, 120);
      if (/^(?:UNIT|Unit|MODULE|Module)\b/i.test(firstLine)) currentUnit = firstLine.trim().slice(0, 120);

      for (let start = 0; start < section.length; start += CHUNK_CHAR_SIZE - CHUNK_CHAR_OVERLAP) {
        const slice = section.slice(start, start + CHUNK_CHAR_SIZE).trim();
        if (slice.length > 30) {
          chunks.push({
            chunkText: slice,
            subject: currentSubject,
            unit: currentUnit,
            domain,
          });
        }
        if (start + CHUNK_CHAR_SIZE >= section.length) break;
      }
    }
    return chunks;
  }

  for (let start = 0; start < text.length; start += CHUNK_CHAR_SIZE - CHUNK_CHAR_OVERLAP) {
    const slice = text.slice(start, start + CHUNK_CHAR_SIZE).trim();
    if (slice.length > 20) {
      chunks.push({ chunkText: slice, subject: "", unit: "", domain });
    }
    if (start + CHUNK_CHAR_SIZE >= text.length) break;
  }
  return chunks;
}

/**
 * Registers a document for incremental serverless RAG ingestion and processes the first bounded batch.
 */
export async function startDocumentIngestion({
  sourceType,
  sourceId = "",
  title,
  sourceRef = "",
  rawText,
  institution = "global",
  visibility = "institution",
  domain = "",
  version = "1.0",
  createdBy = null,
}) {
  const normalized = normalizeText(rawText);
  if (!normalized) {
    throw new Error("Document text cannot be empty.");
  }

  const contentHash = computeContentHash(normalized);

  // Deduplication check: reuse completed document with identical hash, institution & sourceType
  const existing = await KnowledgeDocument.findOne({
    contentHash,
    institution,
    sourceType,
    status: "completed",
  });
  if (existing) {
    return {
      deduplicated: true,
      document: existing,
      task: null,
      status: "completed",
    };
  }

  const plannedChunks = chunkDocumentText(normalized, { sourceType, domain });

  const doc = await KnowledgeDocument.create({
    sourceType,
    sourceId,
    title,
    sourceRef,
    institution,
    visibility,
    version,
    contentHash,
    rawText: normalized,
    status: "pending",
    totalChunks: plannedChunks.length,
    processedChunks: 0,
    createdBy,
  });

  const task = await createTask({
    taskType: "rag_ingest",
    payload: { documentId: doc._id.toString(), domain },
    total: plannedChunks.length,
    createdBy,
  });

  const advanced = await advanceIngestionTask(task._id);
  return {
    deduplicated: false,
    document: advanced.document,
    task: advanced.task,
    status: advanced.task.status,
  };
}

/**
 * Processes one bounded batch of chunks for an ingestion task (serverless-safe).
 */
export async function advanceIngestionTask(taskId) {
  const task = await acquireTask(taskId);
  if (!task) {
    const current = await KnowledgeDocument.findById(taskId).catch(() => null);
    return { skipped: true, document: current, task: null };
  }

  try {
    const doc = await KnowledgeDocument.findById(task.payload.documentId);
    if (!doc) {
      await failTask(task._id, "Parent KnowledgeDocument not found");
      throw new Error("Parent KnowledgeDocument not found");
    }

    doc.status = "processing";
    await doc.save();

    const plannedChunks = chunkDocumentText(doc.rawText, {
      sourceType: doc.sourceType,
      domain: task.payload.domain || "",
    });

    const startIdx = doc.processedChunks || 0;
    const endIdx = Math.min(startIdx + MAX_CHUNKS_PER_INVOCATION, plannedChunks.length);
    const batch = plannedChunks.slice(startIdx, endIdx);

    if (batch.length > 0) {
      const { vectors, model, dims } = await embedTexts(
        batch.map((c) => c.chunkText),
        { batchSize: MAX_CHUNKS_PER_INVOCATION },
      );

      const ops = batch.map((c, offset) => {
        const chunkIndex = startIdx + offset;
        return {
          updateOne: {
            filter: { documentId: doc._id, chunkIndex },
            update: {
              $setOnInsert: {
                documentId: doc._id,
                chunkIndex,
                chunkText: c.chunkText,
                embedding: vectors[offset],
                embeddingModel: model || DEFAULT_EMBEDDING_MODEL,
                embeddingVersion: DEFAULT_EMBEDDING_VERSION,
                embeddingDims: dims,
                contentHash: computeContentHash(c.chunkText),
                sourceType: doc.sourceType,
                domain: c.domain || "",
                subject: c.subject || "",
                unit: c.unit || "",
                institution: doc.institution,
                visibility: doc.visibility,
              },
            },
            upsert: true,
          },
        };
      });

      await KnowledgeChunk.bulkWrite(ops, { ordered: false });
    }

    doc.processedChunks = endIdx;
    doc.totalChunks = plannedChunks.length;

    if (endIdx >= plannedChunks.length) {
      doc.status = "completed";
      doc.error = null;
      await doc.save();
      const completed = await completeTask(
        task._id,
        { documentId: doc._id.toString(), chunksIndexed: plannedChunks.length },
        { total: plannedChunks.length, processed: endIdx, failed: 0 },
      );
      return { skipped: false, document: doc, task: completed };
    }

    await doc.save();
    const pendingTask = await releaseTaskForContinuation(task._id, {
      total: plannedChunks.length,
      processed: endIdx,
      failed: 0,
    });
    return { skipped: false, document: doc, task: pendingTask };
  } catch (err) {
    await failTask(task._id, err.message);
    await KnowledgeDocument.findByIdAndUpdate(task.payload?.documentId, {
      $set: { status: "failed", error: err.message },
    }).catch(() => null);
    throw err;
  }
}

export async function deleteKnowledgeDocument(documentId, institution = null) {
  const filter = institution ? { _id: documentId, institution } : { _id: documentId };
  const doc = await KnowledgeDocument.findOneAndDelete(filter);
  if (!doc) return null;
  await KnowledgeChunk.deleteMany({ documentId: doc._id });
  return doc;
}
