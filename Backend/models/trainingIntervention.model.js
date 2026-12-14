import mongoose from "mongoose";

const trainingInterventionSchema = new mongoose.Schema(
  {
    tpoId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    institution: { type: String, default: "", index: true },
    isDemo: { type: Boolean, default: false, index: true },
    title: { type: String, required: true, trim: true },
    targetBatch: { type: String, default: "" },
    targetSkills: [{ type: String }],
    selectedStudents: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
    objective: { type: String, required: true },
    resources: [{ title: String, url: String }],
    startDate: { type: Date, default: null },
    endDate: { type: Date, default: null },
    status: {
      type: String,
      enum: ["planned", "active", "completed", "cancelled"],
      default: "planned",
    },
    preAssessmentAvg: { type: Number, min: 0, max: 100, default: null },
    postAssessmentAvg: { type: Number, min: 0, max: 100, default: null },
    outcomesSummary: { type: String, default: "" },
  },
  { timestamps: true },
);

trainingInterventionSchema.index({ institution: 1, status: 1, createdAt: -1 });

export const TrainingIntervention = mongoose.model("TrainingIntervention", trainingInterventionSchema);
