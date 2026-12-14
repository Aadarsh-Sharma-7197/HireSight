import mongoose from "mongoose";

const roadmapTaskSchema = new mongoose.Schema({
  id: { type: String, required: true },
  title: { type: String, required: true },
  completed: { type: Boolean, default: false },
  completedAt: { type: Date, default: null },
  resourceTitle: { type: String, default: "" },
  resourceUrl: { type: String, default: "" },
});

const milestoneSchema = new mongoose.Schema({
  id: { type: String, required: true },
  title: { type: String, required: true },
  objective: { type: String, default: "" },
  requiredSkills: [{ type: String }],
  estimatedHours: { type: Number, default: 10 },
  status: {
    type: String,
    enum: ["pending", "in_progress", "completed"],
    default: "pending",
  },
  order: { type: Number, default: 1 },
  tasks: [roadmapTaskSchema],
});

const roadmapSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
      index: true,
    },
    targetRole: { type: String, required: true },
    targetCompletionDate: { type: Date, default: null },
    version: { type: Number, default: 1 },
    milestones: [milestoneSchema],
    nextBestActions: [{ type: String }],
  },
  { timestamps: true },
);

export const Roadmap = mongoose.model("Roadmap", roadmapSchema);
