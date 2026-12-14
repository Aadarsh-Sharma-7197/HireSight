import { User } from "../models/user.model.js";
import { ReadinessSnapshot } from "../models/readinessSnapshot.model.js";
import { JobApplication } from "../models/jobApplication.model.js";
import { aggregateStudentSkillProfile, calculateReadiness } from "../services/readinessEngine.service.js";
import { getOrBuildRoadmap, toggleRoadmapTask } from "../services/roadmap.service.js";
import { generatePracticeInterview, evaluatePracticeInterview } from "../services/aiInterviewCoach.service.js";

export const getSkillProfile = async (req, res) => {
  try {
    const profile = await aggregateStudentSkillProfile(req.user._id);
    res.status(200).json({ profile });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const updateSelfReportedSkills = async (req, res) => {
  try {
    const { skills } = req.body;
    if (!Array.isArray(skills)) {
      return res.status(400).json({ message: "skills must be an array of strings" });
    }
    const sanitized = skills.map((s) => String(s).trim()).filter(Boolean).slice(0, 50);
    await User.findByIdAndUpdate(req.user._id, { $set: { skills: sanitized } });
    const profile = await aggregateStudentSkillProfile(req.user._id);
    res.status(200).json({ profile });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getReadiness = async (req, res) => {
  try {
    const targetRole = req.query.role || null;
    const snapshot = await calculateReadiness(req.user._id, targetRole);
    const history = await ReadinessSnapshot.find({ userId: req.user._id })
      .sort({ calculatedAt: -1 })
      .limit(10)
      .select("targetRole overallScore evidenceCoverage calculatedAt algorithmVersion")
      .lean();
    res.status(200).json({ readiness: snapshot, history });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getRoadmap = async (req, res) => {
  try {
    const targetRole = req.query.role || null;
    const regenerate = req.query.regenerate === "true";
    const result = await getOrBuildRoadmap(req.user._id, { targetRole, regenerate });
    res.status(200).json(result);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const updateRoadmapTask = async (req, res) => {
  try {
    const { completed } = req.body;
    const roadmap = await toggleRoadmapTask(req.user._id, req.params.taskId, completed);
    res.status(200).json({ roadmap });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

export const getApplications = async (req, res) => {
  try {
    const applications = await JobApplication.find({ userId: req.user._id })
      .sort({ updatedAt: -1 })
      .lean();
    res.status(200).json({ applications });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const createApplication = async (req, res) => {
  try {
    const { company, roleTitle, domain, jobUrl, source, status, notes } = req.body;
    if (!company || !roleTitle) {
      return res.status(400).json({ message: "company and roleTitle are required." });
    }
    const app = await JobApplication.create({
      userId: req.user._id,
      company,
      roleTitle,
      domain: domain || "",
      jobUrl: jobUrl || "",
      source: source || "HireSight",
      status: status || "saved",
      appliedAt: status === "applied" ? new Date() : null,
      notes: notes || "",
    });
    res.status(201).json({ application: app });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const updateApplication = async (req, res) => {
  try {
    const { status, notes } = req.body;
    const app = await JobApplication.findOne({ _id: req.params.id, userId: req.user._id });
    if (!app) return res.status(404).json({ message: "Application not found." });

    if (status) {
      app.status = status;
      if (status === "applied" && !app.appliedAt) app.appliedAt = new Date();
    }
    if (notes !== undefined) app.notes = notes;
    await app.save();
    res.status(200).json({ application: app });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const startMockInterview = async (req, res) => {
  try {
    const { role, interviewType, difficulty } = req.body || {};
    const result = await generatePracticeInterview({
      role,
      interviewType,
      difficulty,
      institution: req.user?.college || "global",
    });
    res.status(200).json(result);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const evaluateMockInterview = async (req, res) => {
  try {
    const { role, interviewType, difficulty, qaPairs } = req.body || {};
    if (!Array.isArray(qaPairs) || qaPairs.length === 0) {
      return res.status(400).json({ message: "qaPairs array is required." });
    }
    const result = await evaluatePracticeInterview({ role, interviewType, difficulty, qaPairs });
    res.status(result.aiStatus === "failed" ? 502 : 200).json(result);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
