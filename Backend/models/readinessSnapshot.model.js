import mongoose from "mongoose";

const readinessSnapshotSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    targetRole: { type: String, required: true },
    algorithmVersion: { type: String, default: "2.0.0" },
    overallScore: { type: Number, min: 0, max: 100, required: true },
    dimensions: {
      technicalAlignment: { type: Number, min: 0, max: 100, default: 0 },
      verifiedSkills: { type: Number, min: 0, max: 100, default: 0 },
      projectEvidence: { type: Number, min: 0, max: 100, default: 0 },
      problemSolving: { type: Number, min: 0, max: 100, default: 0 },
      interviewPerformance: { type: Number, min: 0, max: 100, default: 0 },
    },
    evidenceCoverage: { type: Number, min: 0, max: 100, default: 0 },
    matchedSkills: [{ type: String }],
    missingSkills: [{ type: String }],
    missingEvidence: [{ type: String }],
    recommendedActions: [{ type: String }],
    explanation: { type: String, default: "" },
    calculatedAt: { type: Date, default: Date.now },
  },
  { timestamps: true },
);

readinessSnapshotSchema.index({ userId: 1, calculatedAt: -1 });

export const ReadinessSnapshot = mongoose.model("ReadinessSnapshot", readinessSnapshotSchema);
