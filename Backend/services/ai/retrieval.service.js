import { KnowledgeChunk } from "../../models/knowledgeChunk.model.js";
import { embedQueryText } from "./aiClient.service.js";

const ATLAS_VECTOR_INDEX = process.env.ATLAS_VECTOR_INDEX || "knowledge_vector_index";

function cosineSimilarity(a, b) {
  if (!Array.isArray(a) || !Array.isArray(b) || a.length !== b.length || a.length === 0) return 0;
  let dot = 0;
  let normA = 0;
  let normB = 0;
  for (let i = 0; i < a.length; i++) {
    dot += a[i] * b[i];
    normA += a[i] * a[i];
    normB += b[i] * b[i];
  }
  const denom = Math.sqrt(normA) * Math.sqrt(normB);
  return denom ? dot / denom : 0;
}

/**
 * Retrieves relevant knowledge chunks with strict institution & visibility isolation.
 * Uses MongoDB Atlas $vectorSearch when available, with an explicit labeled fallback.
 */
export async function retrieveKnowledge({
  query,
  institution = "global",
  sourceTypes = [],
  domain = "",
  topK = 6,
  maxContextChars = 9000,
}) {
  if (!query || !query.trim()) {
    return { chunks: [], retrievalMode: "none", insufficientEvidence: true };
  }

  const visibilityFilter = {
    $or: [{ visibility: "public" }, { institution }],
  };
  const preFilter = {
    ...visibilityFilter,
    ...(sourceTypes.length > 0 ? { sourceType: { $in: sourceTypes } } : {}),
    ...(domain ? { domain } : {}),
  };

  let queryVector = null;
  try {
    const emb = await embedQueryText(query);
    queryVector = emb.vector;
  } catch (err) {
    console.warn("[RAG:retrieve] Query embedding failed, using keyword fallback:", err.message);
  }

  let results = [];
  let retrievalMode = "atlas_vector_search";

  if (queryVector) {
    try {
      results = await KnowledgeChunk.aggregate([
        {
          $vectorSearch: {
            index: ATLAS_VECTOR_INDEX,
            path: "embedding",
            queryVector,
            numCandidates: Math.max(topK * 8, 40),
            limit: topK * 2,
            filter: preFilter,
          },
        },
        {
          $project: {
            documentId: 1,
            chunkText: 1,
            chunkIndex: 1,
            contentHash: 1,
            sourceType: 1,
            domain: 1,
            subject: 1,
            unit: 1,
            pageNumber: 1,
            institution: 1,
            visibility: 1,
            score: { $meta: "vectorSearchScore" },
          },
        },
      ]);
    } catch {
      retrievalMode = "fallback_cosine";
      results = [];
    }
  } else {
    retrievalMode = "fallback_keyword";
  }

  // Safe local/non-Atlas fallback
  if (results.length === 0) {
    const candidates = await KnowledgeChunk.find(preFilter)
      .select("documentId chunkText chunkIndex contentHash sourceType domain subject unit pageNumber institution visibility embedding")
      .limit(200)
      .lean();

    const terms = query
      .toLowerCase()
      .split(/\W+/)
      .filter((t) => t.length > 2);

    results = candidates
      .map((c) => {
        const vecScore = queryVector ? cosineSimilarity(queryVector, c.embedding) : 0;
        const lower = c.chunkText.toLowerCase();
        const kwHits = terms.reduce((acc, t) => acc + (lower.includes(t) ? 1 : 0), 0);
        const kwScore = terms.length ? kwHits / terms.length : 0;
        const score = queryVector ? vecScore * 0.8 + kwScore * 0.2 : kwScore;
        const { embedding: _e, ...rest } = c;
        return { ...rest, score };
      })
      .filter((c) => c.score > 0.05)
      .sort((a, b) => b.score - a.score);
  }

  // Deduplicate by contentHash and enforce context budget
  const seenHashes = new Set();
  const selected = [];
  let charBudget = 0;

  for (const item of results) {
    if (seenHashes.has(item.contentHash)) continue;
    if (charBudget + item.chunkText.length > maxContextChars) break;
    seenHashes.add(item.contentHash);
    selected.push(item);
    charBudget += item.chunkText.length;
    if (selected.length >= topK) break;
  }

  return {
    chunks: selected,
    retrievalMode,
    insufficientEvidence: selected.length === 0,
  };
}

/**
 * Formats retrieved chunks as untrusted reference data to prevent prompt injection.
 */
export function formatUntrustedContext(chunks) {
  if (!chunks || chunks.length === 0) {
    return "No relevant reference documents found.";
  }

  return chunks
    .map((c, idx) => {
      const safeText = String(c.chunkText || "")
        .replace(/<\/?reference_data[^>]*>/gi, "")
        .trim();
      const meta = [
        `sourceType=${c.sourceType}`,
        c.subject ? `subject=${c.subject}` : null,
        c.unit ? `unit=${c.unit}` : null,
        c.pageNumber ? `page=${c.pageNumber}` : null,
      ]
        .filter(Boolean)
        .join(", ");
      return `<reference_data index="${idx + 1}" ${meta}>\n${safeText}\n</reference_data>`;
    })
    .join("\n\n");
}
