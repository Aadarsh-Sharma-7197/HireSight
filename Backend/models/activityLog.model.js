import mongoose from "mongoose";

const activityLogSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    activityType: {
      type: String,
      enum: [
        "career_dna_started",
        "career_dna_completed",
        "curriculum_uploaded",
        "curriculum_analyzed",
        "mock_interview_started",
        "mock_interview_completed",
        "profile_updated",
        "social_link_added",
      ],
      required: true,
    },
    title: { type: String, required: true },
    description: { type: String },
    metadata: { type: mongoose.Schema.Types.Mixed },
    createdAt: { type: Date, default: Date.now },
  },
  { timestamps: true },
);

// Index for fast queries by user and date
activityLogSchema.index({ userId: 1, createdAt: -1 });

export const ActivityLog = mongoose.model("ActivityLog", activityLogSchema);
