import { v4 as uuidv4 } from "uuid";
import { getBatchStatsData } from "../services/tpoBatchAnalytics.service.js";
import { generatePitchNarrative } from "../services/pitchNarrative.service.js";
import { analyzeGapReport } from "../services/gapAnalysis.service.js";
import { syncBatchMetrics } from "../services/studentMetrics.service.js";
import { TpoReport } from "../models/tpoReport.model.js";
import { CompanyFeedback } from "../models/companyFeedback.model.js";
import { GapReport } from "../models/gapReport.model.js";
import { CareerDna } from "../models/careerDna.model.js";
import { TrainingIntervention } from "../models/trainingIntervention.model.js";
import { fetchCompaniesForDomain } from "../services/placementCompanies.service.js";
import { startDocumentIngestion } from "../services/ai/ingestion.service.js";

const VALID_DOMAINS = [
  "Full-Stack Development", "Frontend Development", "Backend Development",
  "Data Science & Analytics", "Machine Learning / AI", "DevOps & Cloud Engineering",
  "Mobile App Development", "UI/UX Design", "Cybersecurity", "Product Management",
];

export const getValidDomains = (req, res) => {
  res.status(200).json({ domains: VALID_DOMAINS });
};

export const getCompaniesByDomain = async (req, res) => {
  const { domain } = req.query;
  if (!domain) return res.status(400).json({ message: "domain query parameter is required." });
  if (!VALID_DOMAINS.includes(domain)) return res.status(400).json({ message: "Invalid domain.", validDomains: VALID_DOMAINS });
  try {
    const data = await fetchCompaniesForDomain(domain);
    res.status(200).json(data);
  } catch (err) {
    console.error("fetchCompaniesForDomain Error Details:", err);
    res.status(500).json({ message: "Failed to fetch company data." });
  }
};

export const getBatchStats = async (req, res) => {
  try {
    const { domain, branch, year, institution } = req.query;
    const stats = await getBatchStatsData({
      domain,
      branch,
      year,
      institution,
      isDemo: Boolean(req.user?.isDemo),
    });
    res.status(200).json(stats);
  } catch (err) {
    console.error("getBatchStats Error:", err);
    res.status(500).json({ message: "Failed to fetch batch stats." });
  }
};

export const getStudentDetail = async (req, res) => {
  try {
    const { id } = req.params;
    const dna = await CareerDna.findOne({ userId: id, status: "completed" }).lean();
    if (!dna) return res.status(404).json({ message: "No Career DNA found for this student." });
    res.status(200).json({ report: dna.report, submittedAt: dna.createdAt });
  } catch (err) {
    console.error("getStudentDetail Error:", err);
    res.status(500).json({ message: "Failed to fetch student detail." });
  }
};

export const generatePitchReport = async (req, res) => {
  try {
    const isDemo = Boolean(req.user?.isDemo);
    const stats = await getBatchStatsData({ isDemo });
    const narrative = await generatePitchNarrative(stats);
    const token = uuidv4();

    const report = await TpoReport.create({
      tpoId: req.user._id,
      isDemo,
      narrative,
      batchStats: {
        totalStudents: stats.totalStudents,
        verifiedCount: stats.verifiedCount,
        verifiedPercentage: stats.verifiedPercentage,
        avgReadiness: stats.avgReadiness,
        domainDistribution: stats.domainDistribution,
        students: stats.students,
      },
      shareToken: token,
    });

    res.status(201).json({ report, shareToken: token });
  } catch (err) {
    console.error("generatePitchReport Error:", err);
    res.status(500).json({ message: "Failed to generate pitch report." });
  }
};

export const getMyPitchReports = async (req, res) => {
  try {
    const isDemo = Boolean(req.user?.isDemo);
    const filter = { isDemo: isDemo ? true : { $ne: true } };
    const [reports, liveBatchStats] = await Promise.all([
      TpoReport.find(filter).sort({ createdAt: -1 }).lean(),
      getBatchStatsData({ isDemo }),
    ]);
    const enrichedReports = reports.map((r) => ({
      ...r,
      batchStats: liveBatchStats,
    }));
    res.status(200).json({ reports: enrichedReports });
  } catch (err) {
    console.error("getMyPitchReports Error:", err);
    res.status(500).json({ message: "Failed to fetch reports." });
  }
};

export const getPitchReportByToken = async (req, res) => {
  try {
    const report = await TpoReport.findOne({ shareToken: req.params.token }).lean();
    if (!report) return res.status(404).json({ message: "Report not found." });
    const liveBatchStats = await getBatchStatsData({ isDemo: Boolean(report.isDemo) });
    res.status(200).json({ report: { ...report, batchStats: liveBatchStats } });
  } catch (err) {
    console.error("getPitchReportByToken Error:", err);
    res.status(500).json({ message: "Failed to fetch report." });
  }
};

export const submitFeedback = async (req, res) => {
  try {
    const { ratings, comments, visitDate } = req.body;
    if (!ratings || !ratings.technical || !ratings.communication || !ratings.problemSolving || !ratings.attitude) {
      return res.status(400).json({ message: "All four rating dimensions are required." });
    }

    const isDemo = Boolean(req.user?.isDemo);
    const feedback = await CompanyFeedback.create({
      companyId: req.user._id,
      companyName: req.user.name,
      ratings,
      comments: comments || "",
      visitDate: visitDate || new Date(),
      isDemo,
    });

    if (comments && comments.trim().length >= 10) {
      startDocumentIngestion({
        sourceType: "recruiter_feedback",
        sourceId: feedback._id.toString(),
        title: `Recruiter Feedback - ${req.user.name}`,
        rawText: `Company: ${req.user.name}\nRatings: ${JSON.stringify(ratings)}\nComments: ${comments}`,
        institution: req.user?.college || "global",
        visibility: "institution",
        createdBy: req.user._id,
      }).catch((e) => console.warn("Feedback RAG indexing skipped:", e.message));
    }

    res.status(201).json({ message: "Feedback submitted successfully.", feedback });
  } catch (err) {
    console.error("submitFeedback Error:", err);
    res.status(500).json({ message: "Failed to submit feedback." });
  }
};

export const triggerGapAnalysis = async (req, res) => {
  try {
    const isDemo = Boolean(req.user?.isDemo);
    const feedbacks = await CompanyFeedback.find({ isDemo: isDemo ? true : { $ne: true } }).sort({ createdAt: -1 }).lean();
    if (!feedbacks.length) return res.status(400).json({ message: "No feedback available to analyze." });

    const analysis = await analyzeGapReport(feedbacks, {
      institution: req.user?.college || "global",
      domain: req.body?.domain || "",
    });

    const existing = await GapReport.findOne({ isDemo: isDemo ? true : { $ne: true } });
    if (existing) {
      existing.feedbackCount = feedbacks.length;
      existing.analysis = analysis;
      existing.tpoId = req.user._id;
      await existing.save();
      return res.status(200).json({ message: "Gap report updated.", report: existing });
    }

    const report = await GapReport.create({
      tpoId: req.user._id,
      isDemo,
      feedbackCount: feedbacks.length,
      analysis,
    });

    res.status(201).json({ message: "Gap report generated.", report });
  } catch (err) {
    console.error("triggerGapAnalysis Error:", err);
    res.status(500).json({ message: "Failed to analyze gaps." });
  }
};

export const getGapReport = async (req, res) => {
  try {
    const isDemo = Boolean(req.user?.isDemo);
    const report = await GapReport.findOne({ isDemo: isDemo ? true : { $ne: true } }).sort({ createdAt: -1 }).lean();
    if (!report) return res.status(200).json({ report: null });
    res.status(200).json({ report });
  } catch (err) {
    console.error("getGapReport Error:", err);
    res.status(500).json({ message: "Failed to fetch gap report." });
  }
};

export const syncBatchMetricsData = async (req, res) => {
  try {
    const results = await syncBatchMetrics();
    res.status(200).json({ message: "Sync complete", results });
  } catch (err) {
    console.error("Batch Sync Error:", err);
    res.status(500).json({ message: "Failed to sync batch metrics." });
  }
};

export const getInterventions = async (req, res) => {
  try {
    const isDemo = Boolean(req.user?.isDemo);
    const institution = req.user?.college || "";
    const filter = {
      isDemo: isDemo ? true : { $ne: true },
      ...(req.user.role !== "admin" && institution ? { institution } : {}),
    };
    const interventions = await TrainingIntervention.find(filter).sort({ createdAt: -1 }).lean();
    res.status(200).json({ interventions });
  } catch {
    res.status(500).json({ message: "Failed to fetch training interventions." });
  }
};

export const createIntervention = async (req, res) => {
  try {
    const { title, targetBatch, targetSkills, selectedStudents, objective, resources, startDate, endDate } = req.body;
    if (!title || !objective) {
      return res.status(400).json({ message: "title and objective are required." });
    }
    const intervention = await TrainingIntervention.create({
      tpoId: req.user._id,
      institution: req.user?.college || "",
      isDemo: Boolean(req.user?.isDemo),
      title,
      targetBatch: targetBatch || "",
      targetSkills: Array.isArray(targetSkills) ? targetSkills : [],
      selectedStudents: Array.isArray(selectedStudents) ? selectedStudents : [],
      objective,
      resources: Array.isArray(resources) ? resources : [],
      startDate: startDate || null,
      endDate: endDate || null,
    });
    res.status(201).json({ intervention });
  } catch {
    res.status(500).json({ message: "Failed to create training intervention." });
  }
};

export const updateIntervention = async (req, res) => {
  try {
    const { status, preAssessmentAvg, postAssessmentAvg, outcomesSummary } = req.body;
    const intervention = await TrainingIntervention.findById(req.params.id);
    if (!intervention) return res.status(404).json({ message: "Intervention not found." });

    if (status) intervention.status = status;
    if (preAssessmentAvg !== undefined) intervention.preAssessmentAvg = preAssessmentAvg;
    if (postAssessmentAvg !== undefined) intervention.postAssessmentAvg = postAssessmentAvg;
    if (outcomesSummary !== undefined) intervention.outcomesSummary = outcomesSummary;
    await intervention.save();

    res.status(200).json({ intervention });
  } catch {
    res.status(500).json({ message: "Failed to update training intervention." });
  }
};
