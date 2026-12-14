import mongoose from "mongoose";

const companyFeedbackSchema = new mongoose.Schema({
  companyId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  companyName: { type: String, required: true },
  visitDate: { type: Date, default: Date.now },
  ratings: {
    technical: { type: Number, min: 1, max: 5, required: true },
    communication: { type: Number, min: 1, max: 5, required: true },
    problemSolving: { type: Number, min: 1, max: 5, required: true },
    attitude: { type: Number, min: 1, max: 5, required: true },
  },
  comments: { type: String, default: "" },
  batchYear: { type: String, default: () => String(new Date().getFullYear()) },
  isDemo: { type: Boolean, default: false, index: true },
}, { timestamps: true });

export const CompanyFeedback = mongoose.model("CompanyFeedback", companyFeedbackSchema);
