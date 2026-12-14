import mongoose from "mongoose";

const knowledgeDocumentSchema = new mongoose.Schema(
  {
    sourceType: {
      type: String,
      enum: [
        "syllabus",
        "subject_unit",
        "job_description",
        "role_requirement",
        "recruiter_feedback",
        "interview_experience",
        "learning_resource",
        "assessment_rubric",
      ],
      required: true,
    },
    sourceId: { type: String, default: "" },
    title: { type: String, required: true, trim: true },
    sourceRef: { type: String, default: "" },
    institution: { type: String, default: "global", index: true },
    visibility: {
      type: String,
      enum: ["public", "institution", "private"],
      default: "institution",
    },
    version: { type: String, default: "1.0" },
    contentHash: { type: String, required: true, index: true },
    rawText: { type: String, default: "" },
    status: {
      type: String,
      enum: ["pending", "processing", "completed", "failed"],
      default: "pending",
    },
    totalChunks: { type: Number, default: 0 },
    processedChunks: { type: Number, default: 0 },
    error: { type: String, default: null },
    freshUntil: { type: Date, default: null },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null },
  },
  { timestamps: true },
);

knowledgeDocumentSchema.index({ contentHash: 1, institution: 1, sourceType: 1 });
knowledgeDocumentSchema.index({ sourceType: 1, institution: 1, visibility: 1, status: 1 });

export const KnowledgeDocument = mongoose.model("KnowledgeDocument", knowledgeDocumentSchema);
