import mongoose from "mongoose";

const roadmapStepSchema = new mongoose.Schema(
  {
    timeframe: { type: String },
    title: { type: String, required: true },
    description: { type: String, required: true },
  },
  { _id: false },
);

const careerDnaSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    answers: [
      {
        questionId: String,
        category: String,
        question: String,
        type: { type: String },
        answer: mongoose.Schema.Types.Mixed,
      },
    ],
    report: {
      domainFit: {
        primaryDomain: String,
        confidence: Number,
        secondaryDomains: [String],
      },
      thinkingStyle: String,
      cultureFit: String,
      potentialRoles: [String],
      marketOutlook: String,
      strengths: [String],
      reasoning: String,
      roadmap: [roadmapStepSchema],
    },
    status: {
      type: String,
      enum: ["pending", "completed", "failed"],
      default: "pending",
    },
  },
  { timestamps: true },
);

export const CareerDna = mongoose.model("CareerDna", careerDnaSchema);
