import mongoose from "mongoose";
import { v4 as uuidv4 } from "uuid";

const tpoReportSchema = new mongoose.Schema({
  tpoId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  title: { type: String, default: "Batch Placement Readiness Report" },
  batchYear: { type: String, default: () => String(new Date().getFullYear()) },
  narrative: {
    overview: String,
    domainStrengths: String,
    readinessInsight: String,
    callToAction: String,
  },
  batchStats: { type: mongoose.Schema.Types.Mixed },
  shareToken: { type: String, default: uuidv4, unique: true },
  isDemo: { type: Boolean, default: false, index: true },
}, { timestamps: true });

export const TpoReport = mongoose.model("TpoReport", tpoReportSchema);
