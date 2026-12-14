import { KnowledgeDocument } from "../models/knowledgeDocument.model.js";
import { BackgroundTask } from "../models/backgroundTask.model.js";
import {
  startDocumentIngestion,
  advanceIngestionTask,
  deleteKnowledgeDocument,
} from "../services/ai/ingestion.service.js";
import { retrieveKnowledge } from "../services/ai/retrieval.service.js";

export const ingestDocument = async (req, res) => {
  try {
    const { sourceType, sourceId, title, sourceRef, rawText, visibility, domain, version } = req.body;
    if (!sourceType || !title || !rawText) {
      return res.status(400).json({ message: "sourceType, title, and rawText are required." });
    }

    const institution = req.user?.college || "global";
    const result = await startDocumentIngestion({
      sourceType,
      sourceId,
      title,
      sourceRef,
      rawText,
      institution,
      visibility: visibility || "institution",
      domain: domain || "",
      version: version || "1.0",
      createdBy: req.user._id,
    });

    res.status(result.status === "completed" ? 200 : 202).json(result);
  } catch (err) {
    console.error("ingestDocument Error:", err);
    res.status(500).json({ message: err.message || "Ingestion failed." });
  }
};

export const advanceTask = async (req, res) => {
  try {
    const result = await advanceIngestionTask(req.params.taskId);
    res.status(200).json(result);
  } catch (err) {
    res.status(500).json({ message: err.message || "Failed to advance task." });
  }
};

export const getTaskStatus = async (req, res) => {
  try {
    const task = await BackgroundTask.findById(req.params.taskId).lean();
    if (!task) return res.status(404).json({ message: "Task not found." });
    res.status(200).json({ task });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const queryKnowledge = async (req, res) => {
  try {
    const { query, sourceTypes, domain, topK } = req.body;
    if (!query) return res.status(400).json({ message: "query is required." });

    const institution = req.user?.college || "global";
    const result = await retrieveKnowledge({
      query,
      institution,
      sourceTypes: Array.isArray(sourceTypes) ? sourceTypes : [],
      domain: domain || "",
      topK: Math.min(Number(topK) || 6, 15),
    });

    res.status(200).json(result);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const listDocuments = async (req, res) => {
  try {
    const institution = req.user?.college || "global";
    const filter = req.user.role === "admin" ? {} : { $or: [{ visibility: "public" }, { institution }] };
    const docs = await KnowledgeDocument.find(filter)
      .select("-rawText")
      .sort({ updatedAt: -1 })
      .limit(100)
      .lean();
    res.status(200).json({ documents: docs });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const removeDocument = async (req, res) => {
  try {
    const institution = req.user.role === "admin" ? null : (req.user?.college || "global");
    const deleted = await deleteKnowledgeDocument(req.params.id, institution);
    if (!deleted) return res.status(404).json({ message: "Document not found." });
    res.status(200).json({ message: "Document and chunks deleted." });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
