import mongoose from "mongoose";

const focusSubjectSchema = new mongoose.Schema({
  subjectName: { type: String, required: true },
  subjectCode: { type: String, default: "" },
  relevanceScore: { type: Number, min: 1, max: 10 },
  priorityLevel: { type: String, enum: ["Critical", "High", "Medium", "Low"] },
  focusTopics: [{ type: String }],
  skipTopics: [{ type: String }],
  reason: { type: String },
}, { _id: false });

const curriculumInsightSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
    unique: true,
  },
  targetCareer: { type: String, required: true },
  // sha256 of the uploaded PDF bytes — skip AI if same PDF re-uploaded
  syllabusHash: { type: String, required: true },
  analysis: {
    summary: { type: String },
    focusSubjects: [focusSubjectSchema],
    generalAdvice: { type: String },
    quickWins: [{ type: String }],
  },
  status: { type: String, enum: ["pending", "completed", "failed"], default: "pending" },
}, { timestamps: true });

export const CurriculumInsight = mongoose.model("CurriculumInsight", curriculumInsightSchema);