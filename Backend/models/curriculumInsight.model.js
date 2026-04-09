import mongoose from "mongoose";

const focusSubjectSchema = new mongoose.Schema({
  subjectName: { type: String, required: true },
  subjectCode: { type: String },
  relevanceScore: { type: Number, min: 1, max: 10 }, // 1-10 relevance to career
  priorityLevel: { type: String, enum: ["Critical", "High", "Medium", "Low"] },
  focusTopics: [{ type: String }],       // specific topics to focus on
  skipTopics: [{ type: String }],        // topics that can be de-prioritised
  reason: { type: String },              // why this subject matters for the career
}, { _id: false });

const curriculumInsightSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
    index: true,
  },
  curriculumId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Curriculum",
    required: true,
  },
  // Snapshot of what was selected
  university: { type: String, required: true },
  universityCode: { type: String, required: true },
  course: { type: String, required: true },
  branch: { type: String, required: true },
  year: { type: Number, required: true },
  // Career target pulled from CareerDna report
  targetCareer: { type: String, required: true },

  // The actual AI-generated insight
  analysis: {
    summary: { type: String },               // 2-3 sentence overview
    focusSubjects: [focusSubjectSchema],
    generalAdvice: { type: String },         // paragraph of overall advice
    quickWins: [{ type: String }],           // 3-5 actionable quick tips
  },

  status: { type: String, enum: ["pending", "completed", "failed"], default: "pending" },
  // Curriculum version at time of generation — used to detect stale cache
  curriculumVersion: { type: String },
}, { timestamps: true });

// One insight record per user (can be updated when they re-visit)
curriculumInsightSchema.index({ userId: 1 }, { unique: true });

export const CurriculumInsight = mongoose.model("CurriculumInsight", curriculumInsightSchema);