import crypto from "crypto";
import { CurriculumInsight } from "../models/curriculumInsight.model.js";
import { CareerDna } from "../models/careerDna.model.js";
import { analyzeCurriculum } from "../services/curriculumAnalysis.service.js";

/**
 * GET /api/v1/curriculum/insight
 * Returns the student's existing insight (if any).
 */
export const getMyInsight = async (req, res) => {
  try {
    const insight = await CurriculumInsight.findOne({ userId: req.user._id });
    if (!insight) return res.status(404).json({ message: "No insight found." });
    res.status(200).json({ insight });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/**
 * POST /api/v1/curriculum/insight
 * Body (JSON):
 *   university     string
 *   course         string
 *   branch         string
 *   year           number
 *   syllabusBase64 string  — full base64 of the PDF
 *   syllabusText   string  — text extracted from the PDF on the client side
 *                            (we accept pre-extracted text to avoid server-side PDF parsing deps)
 *
 * Flow:
 *  1. Validate fields
 *  2. Fetch career domain from CareerDNA
 *  3. Hash the syllabusBase64 → if identical to cached hash, return cached result
 *  4. Run AI analysis on syllabusText
 *  5. Upsert CurriculumInsight
 */
export const generateInsight = async (req, res) => {
  try {
    const { syllabusBase64, syllabusText } = req.body;
    const userId = req.user._id;

    if (!syllabusBase64 || !syllabusText) {
      return res.status(400).json({
        message: "syllabusBase64 and syllabusText are both required.",
      });
    }

    // 1. Get career domain
    const careerDna = await CareerDna.findOne({ userId, status: "completed" }).sort({ createdAt: -1 });
    if (!careerDna?.report?.domainFit?.primaryDomain) {
      return res.status(400).json({
        message: "Complete your Career DNA assessment first so we can tailor the analysis to your career goal.",
        code: "NO_CAREER_DNA",
      });
    }
    const targetCareer = careerDna.report.domainFit.primaryDomain;

    // 2. Hash the PDF content
    const syllabusHash = crypto.createHash("sha256").update(syllabusBase64).digest("hex");

    // 3. Check existing insight — if same PDF & same career, return cache
    const existing = await CurriculumInsight.findOne({ userId });
    if (
      existing &&
      existing.status === "completed" &&
      existing.syllabusHash === syllabusHash &&
      existing.targetCareer === targetCareer
    ) {
      return res.status(200).json({ insight: existing, cached: true });
    }

    // 4. Run AI + RAG
    const analysis = await analyzeCurriculum({
      syllabusText,
      targetCareer,
      institution: req.user?.college || "global",
      userId,
    });

    // 5. Upsert
    const insight = await CurriculumInsight.findOneAndUpdate(
      { userId },
      {
        userId,
        targetCareer,
        syllabusHash,
        analysis,
        status: "completed",
      },
      { upsert: true, new: true }
    );

    res.status(200).json({ insight, cached: false });
  } catch (err) {
    console.error("CURRICULUM_INSIGHT_ERROR:", err);
    res.status(500).json({ message: err.message || "Analysis failed." });
  }
};

/**
 * Placeholder for admin delete functionality to prevent startup crash.
 */
export const adminDeleteCurriculum = async (req, res) => {
  res.status(501).json({ message: "Not implemented yet." });
};