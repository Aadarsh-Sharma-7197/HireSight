import { v4 as uuidv4 } from "uuid";
import { getBatchStatsData } from "../services/tpoBatchAnalytics.service.js";
import { generatePitchNarrative } from "../services/pitchNarrative.service.js";
import { analyzeGapReport } from "../services/gapAnalysis.service.js";
import { TpoReport } from "../models/tpoReport.model.js";
import { CompanyFeedback } from "../models/companyFeedback.model.js";
import { GapReport } from "../models/gapReport.model.js";
import { CareerDna } from "../models/careerDna.model.js";
import { fetchCompaniesForDomain } from "../services/placementCompanies.service.js";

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
    const { domain } = req.query;
    const stats = await getBatchStatsData({ domain });
    res.status(200).json(stats);
  } catch (err) {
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
    res.status(500).json({ message: "Failed to fetch student detail." });
  }
};

export const generatePitchReport = async (req, res) => {
  try {
    const stats = await getBatchStatsData();
    const narrative = await generatePitchNarrative(stats);
    const token = uuidv4();

    const report = await TpoReport.create({
      tpoId: req.user._id,
      narrative,
      batchStats: {
        totalStudents: stats.totalStudents,
        verifiedCount: stats.verifiedCount,
        verifiedPercentage: stats.verifiedPercentage,
        avgReadiness: stats.avgReadiness,
        domainDistribution: stats.domainDistribution,
      },
      shareToken: token,
    });

    res.status(201).json({ report, shareToken: token });
  } catch (err) {
    res.status(500).json({ message: "Failed to generate pitch report." });
  }
};

export const getMyPitchReports = async (req, res) => {
  try {
    const reports = await TpoReport.find({ tpoId: req.user._id }).sort({ createdAt: -1 }).lean();
    res.status(200).json({ reports });
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch reports." });
  }
};

export const getPitchReportByToken = async (req, res) => {
  try {
    const report = await TpoReport.findOne({ shareToken: req.params.token }).lean();
    if (!report) return res.status(404).json({ message: "Report not found." });
    res.status(200).json({ report });
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch report." });
  }
};

export const submitFeedback = async (req, res) => {
  try {
    const { ratings, comments, visitDate } = req.body;
    if (!ratings || !ratings.technical || !ratings.communication || !ratings.problemSolving || !ratings.attitude) {
      return res.status(400).json({ message: "All four rating dimensions are required." });
    }

    const feedback = await CompanyFeedback.create({
      companyId: req.user._id,
      companyName: req.user.name,
      ratings,
      comments: comments || "",
      visitDate: visitDate || new Date(),
    });

    res.status(201).json({ message: "Feedback submitted successfully.", feedback });
  } catch (err) {
    res.status(500).json({ message: "Failed to submit feedback." });
  }
};

export const triggerGapAnalysis = async (req, res) => {
  try {
    const feedbacks = await CompanyFeedback.find().sort({ createdAt: -1 }).lean();
    if (!feedbacks.length) return res.status(400).json({ message: "No feedback available to analyze." });

    const analysis = await analyzeGapReport(feedbacks);

    const existing = await GapReport.findOne({ tpoId: req.user._id });
    if (existing) {
      existing.feedbackCount = feedbacks.length;
      existing.analysis = analysis;
      await existing.save();
      return res.status(200).json({ message: "Gap report updated.", report: existing });
    }

    const report = await GapReport.create({
      tpoId: req.user._id,
      feedbackCount: feedbacks.length,
      analysis,
    });

    res.status(201).json({ message: "Gap report generated.", report });
  } catch (err) {
    res.status(500).json({ message: "Failed to analyze gaps." });
  }
};

export const getGapReport = async (req, res) => {
  try {
    const report = await GapReport.findOne({ tpoId: req.user._id }).sort({ createdAt: -1 }).lean();
    if (!report) return res.status(200).json({ report: null });
    res.status(200).json({ report });
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch gap report." });
  }
};