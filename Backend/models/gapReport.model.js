import mongoose from "mongoose";

const gapReportSchema = new mongoose.Schema({
  tpoId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  isDemo: { type: Boolean, default: false, index: true },
  feedbackCount: { type: Number, default: 0 },
  analysis: {
    summary: String,
    dimensionScores: {
      technical: Number,
      communication: Number,
      problemSolving: Number,
      attitude: Number,
    },
    marketComparison: String,
    topGaps: [{ gap: String, recommendation: String }],
    rawText: String,
  },
}, { timestamps: true });

export const GapReport = mongoose.model("GapReport", gapReportSchema);
