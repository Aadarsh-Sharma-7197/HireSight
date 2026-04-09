import { Curriculum } from "../models/curriculum.model.js";
import { CurriculumInsight } from "../models/curriculumInsight.model.js";
import { CareerDna } from "../models/careerDna.model.js";
import { analyzeCurriculum } from "../services/curriculumAnalysis.service.js";
import { curriculumSeedData } from "../data/curriculumSeed.js";

// ─── Public/Student ───────────────────────────────────────────────────────────

/**
 * GET /api/v1/curriculum/options
 * Returns list of universities, and for a given university: courses & branches.
 */
export const getCurriculumOptions = async (req, res) => {
  try {
    const data = await Curriculum.find({ isActive: true })
      .select("university universityCode course branch year -_id")
      .lean();

    // Build structured options
    const map = {};
    data.forEach(({ university, universityCode, course, branch, year }) => {
      if (!map[universityCode]) map[universityCode] = { label: university, code: universityCode, courses: {} };
      if (!map[universityCode].courses[course]) map[universityCode].courses[course] = {};
      if (!map[universityCode].courses[course][branch]) map[universityCode].courses[course][branch] = new Set();
      map[universityCode].courses[course][branch].add(year);
    });

    // Serialise Sets
    const options = Object.values(map).map((u) => ({
      ...u,
      courses: Object.entries(u.courses).map(([course, branches]) => ({
        name: course,
        branches: Object.entries(branches).map(([branch, years]) => ({
          name: branch,
          years: [...years].sort(),
        })),
      })),
    }));

    res.status(200).json({ options });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/**
 * GET /api/v1/curriculum/insight
 * Returns the cached insight for the current student (if exists and is fresh).
 */
export const getMyInsight = async (req, res) => {
  try {
    const insight = await CurriculumInsight.findOne({ userId: req.user._id });
    if (!insight) return res.status(200).json({ insight: null, isStale: false });

    // Check if the curriculum was updated after this insight was generated
    const curriculum = await Curriculum.findById(insight.curriculumId).select("version updatedAt").lean();
    const isStale = curriculum && curriculum.version !== insight.curriculumVersion;

    res.status(200).json({ insight, isStale });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/**
 * POST /api/v1/curriculum/insight
 * Body: { universityCode, course, branch, year }
 * Generates AI insight for the student (only if no cached insight OR forced refresh).
 */
export const generateInsight = async (req, res) => {
  try {
    const { universityCode, course, branch, year } = req.body;
    const userId = req.user._id;

    if (!universityCode || !course || !branch || !year) {
      return res.status(400).json({ message: "universityCode, course, branch and year are required." });
    }

    // 1. Check if student already has a non-stale insight for the SAME selection
    const existingInsight = await CurriculumInsight.findOne({ userId });
    if (existingInsight && existingInsight.status === "completed") {
      // Find the curriculum to check version
      const curriculum = await Curriculum.findById(existingInsight.curriculumId).select("version").lean();
      const sameSelection =
        existingInsight.universityCode === universityCode &&
        existingInsight.course === course &&
        existingInsight.branch === branch &&
        existingInsight.year === year;

      if (sameSelection && curriculum && curriculum.version === existingInsight.curriculumVersion) {
        return res.status(200).json({ insight: existingInsight, cached: true });
      }
    }

    // 2. Find the curriculum document
    const curriculum = await Curriculum.findOne({ universityCode, course, branch, year: Number(year), isActive: true });
    if (!curriculum) {
      return res.status(404).json({ message: "Curriculum not found for this selection. Please contact admin." });
    }

    // 3. Get student's career DNA report
    const careerDna = await CareerDna.findOne({ userId, status: "completed" }).sort({ createdAt: -1 });
    if (!careerDna || !careerDna.report?.domainFit?.primaryDomain) {
      return res.status(400).json({
        message: "Please complete your Career DNA assessment first before generating curriculum insights.",
      });
    }
    const targetCareer = careerDna.report.domainFit.primaryDomain;

    // 4. Check if a cached analysis for this career exists in curriculum document
    const cacheKey = targetCareer.toLowerCase().replace(/\s+/g, "_");
    const cachedEntry = curriculum.cachedAnalyses?.get(cacheKey);
    let analysis;

    if (cachedEntry && cachedEntry.analysisJson) {
      // Reuse the curriculum-level cache (shared across all students with same career)
      analysis = JSON.parse(cachedEntry.analysisJson);
    } else {
      // 5. Run AI analysis
      analysis = await analyzeCurriculum({
        university: curriculum.university,
        course: curriculum.course,
        branch: curriculum.branch,
        year: curriculum.year,
        subjects: curriculum.subjects,
        targetCareer,
      });

      // Store in curriculum-level cache
      curriculum.cachedAnalyses.set(cacheKey, {
        analysisJson: JSON.stringify(analysis),
        generatedAt: new Date(),
      });
      await curriculum.save();
    }

    // 6. Upsert the student's insight record
    const insightData = {
      userId,
      curriculumId: curriculum._id,
      university: curriculum.university,
      universityCode: curriculum.universityCode,
      course: curriculum.course,
      branch: curriculum.branch,
      year: curriculum.year,
      targetCareer,
      analysis,
      status: "completed",
      curriculumVersion: curriculum.version,
    };

    const insight = await CurriculumInsight.findOneAndUpdate(
      { userId },
      insightData,
      { upsert: true, new: true }
    );

    res.status(200).json({ insight, cached: false });
  } catch (err) {
    console.error("generateInsight error:", err);
    res.status(500).json({ message: err.message || "Failed to generate insight." });
  }
};

// ─── Admin ────────────────────────────────────────────────────────────────────

/**
 * GET /api/v1/curriculum/admin/list
 * Returns all curricula for admin management.
 */
export const adminListCurricula = async (req, res) => {
  try {
    const list = await Curriculum.find().select("-cachedAnalyses").lean();
    res.status(200).json({ curricula: list });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/**
 * POST /api/v1/curriculum/admin/upsert
 * Creates or updates a curriculum entry.
 * When curriculum is updated, cached AI analyses are cleared so they regenerate.
 */
export const adminUpsertCurriculum = async (req, res) => {
  try {
    const { universityCode, university, course, branch, year, subjects, version } = req.body;
    if (!universityCode || !course || !branch || !year || !subjects) {
      return res.status(400).json({ message: "universityCode, course, branch, year and subjects are required." });
    }

    const existing = await Curriculum.findOne({ universityCode, course, branch, year: Number(year) });
    if (existing) {
      existing.university = university || existing.university;
      existing.subjects = subjects;
      existing.version = version || new Date().toISOString().slice(0, 7); // e.g. "2025-01"
      existing.cachedAnalyses = new Map(); // Bust the AI cache so it regenerates
      existing.isActive = true;
      await existing.save();
      return res.status(200).json({ message: "Curriculum updated. AI insights will regenerate on next student access.", curriculum: existing });
    }

    const created = await Curriculum.create({
      university,
      universityCode,
      course,
      branch,
      year: Number(year),
      subjects,
      version: version || new Date().toISOString().slice(0, 7),
    });
    res.status(201).json({ message: "Curriculum created.", curriculum: created });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/**
 * POST /api/v1/curriculum/admin/seed
 * Seeds default curricula (AKTU etc.) into the database. Safe to run multiple times.
 */
export const adminSeedCurricula = async (req, res) => {
  try {
    let created = 0;
    let skipped = 0;

    for (const entry of curriculumSeedData) {
      const exists = await Curriculum.findOne({
        universityCode: entry.universityCode,
        course: entry.course,
        branch: entry.branch,
        year: entry.year,
      });
      if (exists) { skipped++; continue; }
      await Curriculum.create(entry);
      created++;
    }

    res.status(200).json({ message: `Seed complete. Created: ${created}, Skipped (already exist): ${skipped}.` });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/**
 * DELETE /api/v1/curriculum/admin/:id
 * Soft-deletes a curriculum (sets isActive = false).
 */
export const adminDeleteCurriculum = async (req, res) => {
  try {
    const curriculum = await Curriculum.findByIdAndUpdate(
      req.params.id,
      { isActive: false },
      { new: true }
    );
    if (!curriculum) return res.status(404).json({ message: "Curriculum not found." });
    res.status(200).json({ message: "Curriculum deactivated." });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};