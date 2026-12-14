import express from "express";
import { protect, authorize } from "../middleware/auth.middleware.js";
import {
  getSkillProfile,
  updateSelfReportedSkills,
  getReadiness,
  getRoadmap,
  updateRoadmapTask,
  getApplications,
  createApplication,
  updateApplication,
  startMockInterview,
  evaluateMockInterview,
} from "../controllers/intelligence.controller.js";

const router = express.Router();

router.use(protect, authorize("student", "user", "admin"));

router.get("/skills", getSkillProfile);
router.put("/skills", updateSelfReportedSkills);
router.get("/readiness", getReadiness);
router.get("/roadmap", getRoadmap);
router.patch("/roadmap/tasks/:taskId", updateRoadmapTask);
router.get("/applications", getApplications);
router.post("/applications", createApplication);
router.patch("/applications/:id", updateApplication);
router.post("/mock-interview/start", startMockInterview);
router.post("/mock-interview/evaluate", evaluateMockInterview);

export default router;
