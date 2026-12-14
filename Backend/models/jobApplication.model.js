import mongoose from "mongoose";

const jobApplicationSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    company: { type: String, required: true, trim: true },
    roleTitle: { type: String, required: true, trim: true },
    domain: { type: String, default: "" },
    jobUrl: { type: String, default: "" },
    source: { type: String, default: "HireSight" },
    status: {
      type: String,
      enum: ["saved", "applied", "assessment", "interview", "offer", "rejected", "withdrawn"],
      default: "saved",
    },
    appliedAt: { type: Date, default: null },
    notes: { type: String, default: "" },
    outcomeSource: {
      type: String,
      enum: ["student-reported", "institution-verified"],
      default: "student-reported",
    },
  },
  { timestamps: true },
);

jobApplicationSchema.index({ userId: 1, status: 1, updatedAt: -1 });

export const JobApplication = mongoose.model("JobApplication", jobApplicationSchema);
