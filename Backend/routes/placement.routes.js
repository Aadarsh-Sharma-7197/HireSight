import express from "express";
import { protect } from "../middleware/auth.middleware.js";
import {
  getCompaniesByDomain,
  getValidDomains,
  getBatchStats,
  getStudentDetail,
  generatePitchReport,
  getMyPitchReports,
  getPitchReportByToken,
  submitFeedback,
  triggerGapAnalysis,
  getGapReport,
  syncBatchMetricsData,
  getInterventions,
  createIntervention,
  updateIntervention,
} from "../controllers/placement.controller.js";

const router = express.Router();

const isTPO = (req, res, next) => {
  if (req.user && ["placement_officer", "admin"].includes(req.user.role)) return next();
  res.status(403).json({ message: "Access restricted to Placement Officers." });
};

const isRecruiter = (req, res, next) => {
  if (req.user && ["recruiter", "admin"].includes(req.user.role)) return next();
  res.status(403).json({ message: "Access restricted to Company Recruiters." });
};

// Original routes
router.get("/domains", protect, isTPO, getValidDomains);
router.get("/companies", protect, isTPO, getCompaniesByDomain);

// TPO batch dashboard
router.get("/batch-stats", protect, isTPO, getBatchStats);
router.get("/students/:id", protect, isTPO, getStudentDetail);

// Pitch report
router.post("/pitch-report", protect, isTPO, generatePitchReport);
router.get("/pitch-reports", protect, isTPO, getMyPitchReports);
router.get("/pitch-report/:token", getPitchReportByToken); // public

// Company feedback
router.post("/feedback", protect, isRecruiter, submitFeedback);

// Gap report
router.post("/gap-analysis", protect, isTPO, triggerGapAnalysis);
router.get("/gap-report", protect, isTPO, getGapReport);

// Sync metrics
router.post('/sync-metrics', protect, isTPO, syncBatchMetricsData);

// Training interventions
router.get('/interventions', protect, isTPO, getInterventions);
router.post('/interventions', protect, isTPO, createIntervention);
router.patch('/interventions/:id', protect, isTPO, updateIntervention);

export default router;
