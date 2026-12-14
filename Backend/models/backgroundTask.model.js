import mongoose from "mongoose";

const backgroundTaskSchema = new mongoose.Schema(
  {
    taskType: {
      type: String,
      enum: ["rag_ingest", "job_sync", "metrics_sync", "roadmap_generate", "gap_analysis"],
      required: true,
    },
    status: {
      type: String,
      enum: ["pending", "processing", "completed", "failed", "cancelled"],
      default: "pending",
    },
    payload: { type: mongoose.Schema.Types.Mixed, default: {} },
    progress: {
      total: { type: Number, default: 0 },
      processed: { type: Number, default: 0 },
      failed: { type: Number, default: 0 },
    },
    attempts: { type: Number, default: 0 },
    maxAttempts: { type: Number, default: 3 },
    leaseExpiresAt: { type: Date, default: null },
    lockedBy: { type: String, default: null },
    lastError: { type: String, default: null },
    result: { type: mongoose.Schema.Types.Mixed, default: null },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null },
  },
  { timestamps: true },
);

backgroundTaskSchema.index({ status: 1, leaseExpiresAt: 1, createdAt: 1 });

export const BackgroundTask = mongoose.model("BackgroundTask", backgroundTaskSchema);
