import mongoose from "mongoose";

const skillEvidenceSchema = new mongoose.Schema(
  {
    canonicalId: { type: String, required: true },
    displayName: { type: String, required: true },
    proficiency: { type: Number, min: 0, max: 100, default: null },
    evidenceType: {
      type: String,
      enum: [
        "self-reported",
        "learning",
        "demonstrated",
        "practice-assessed",
        "human-verified",
        "unknown",
      ],
      default: "self-reported",
    },
    evidenceSource: { type: String, default: "profile" },
    verificationStatus: {
      type: String,
      enum: ["unverified", "pending", "verified"],
      default: "unverified",
    },
    lastAssessedAt: { type: Date, default: null },
  },
  { _id: false },
);

const studentSkillProfileSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
      index: true,
    },
    skills: [skillEvidenceSchema],
    lastAggregatedAt: { type: Date, default: Date.now },
  },
  { timestamps: true },
);

export const StudentSkillProfile = mongoose.model("StudentSkillProfile", studentSkillProfileSchema);
