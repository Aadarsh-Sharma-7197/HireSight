import mongoose from "mongoose";

const subjectSchema = new mongoose.Schema({
  name: { type: String, required: true },
  code: { type: String },
  topics: [{ type: String }],
}, { _id: false });

const curriculumSchema = new mongoose.Schema({
  university: { type: String, required: true },
  universityCode: { type: String, required: true }, // e.g. "AKTU", "DU"
  course: { type: String, required: true },        // e.g. "B.Tech"
  branch: { type: String, required: true },        // e.g. "Computer Science"
  year: { type: Number, required: true, min: 1, max: 5 }, // current year of study
  semester: { type: Number },                       // optional, derived from year
  subjects: [subjectSchema],
  version: { type: String, default: "2024-25" },   // academic year version
  isActive: { type: Boolean, default: true },
  // Cached AI analysis keyed by career domain
  // Map<primaryDomain, analysisObject>
  cachedAnalyses: {
    type: Map,
    of: {
      analysisJson: { type: String },              // JSON string of the full AI analysis
      generatedAt: { type: Date },
    },
    default: {},
  },
}, { timestamps: true });

// Compound index so lookups are fast
curriculumSchema.index({ universityCode: 1, course: 1, branch: 1, year: 1 }, { unique: true });

export const Curriculum = mongoose.model("Curriculum", curriculumSchema);