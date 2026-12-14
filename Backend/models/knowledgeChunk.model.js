import mongoose from "mongoose";

const knowledgeChunkSchema = new mongoose.Schema(
  {
    documentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "KnowledgeDocument",
      required: true,
      index: true,
    },
    chunkText: { type: String, required: true },
    embedding: { type: [Number], required: true },
    embeddingModel: { type: String, required: true, default: "gemini-embedding-001" },
    embeddingVersion: { type: String, default: "v1" },
    embeddingDims: { type: Number, required: true },
    chunkIndex: { type: Number, required: true },
    contentHash: { type: String, required: true },
    sourceType: { type: String, required: true },
    domain: { type: String, default: "" },
    subject: { type: String, default: "" },
    semester: { type: Number, default: null },
    unit: { type: String, default: "" },
    pageNumber: { type: Number, default: null },
    institution: { type: String, default: "global" },
    visibility: {
      type: String,
      enum: ["public", "institution", "private"],
      default: "institution",
    },
    metadata: { type: mongoose.Schema.Types.Mixed, default: {} },
  },
  { timestamps: true },
);

knowledgeChunkSchema.index({ documentId: 1, chunkIndex: 1 }, { unique: true });
knowledgeChunkSchema.index({ institution: 1, visibility: 1, sourceType: 1, domain: 1 });

export const KnowledgeChunk = mongoose.model("KnowledgeChunk", knowledgeChunkSchema);
