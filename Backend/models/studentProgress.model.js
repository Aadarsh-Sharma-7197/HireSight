import mongoose from "mongoose";

const studentProgressSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
      index: true,
    },
    careerDnaCompleted: { type: Boolean, default: false },
    curriculumInsightCompleted: { type: Boolean, default: false },
    skillsVerified: { type: Number, default: 0 },
    lastActivityDate: { type: Date },
    readinessScore: { type: Number, default: 0 },
    activityLog: [
      {
        activityType: { type: String }, // career_dna, curriculum, skill_verification
        description: { type: String },
        timestamp: { type: Date, default: Date.now },
        metadata: { type: mongoose.Schema.Types.Mixed },
      },
    ],
  },
  { timestamps: true },
);

export const StudentProgress = mongoose.model(
  "StudentProgress",
  studentProgressSchema,
);
