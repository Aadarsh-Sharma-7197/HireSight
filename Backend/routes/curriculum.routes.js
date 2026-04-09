import express from "express";
import { protect, isAdmin } from "../middleware/auth.middleware.js";
import {
  getCurriculumOptions,
  getMyInsight,
  generateInsight,
  adminListCurricula,
  adminUpsertCurriculum,
  adminSeedCurricula,
  adminDeleteCurriculum,
} from "../controllers/curriculum.controller.js";

const router = express.Router();

// ── Student routes ────────────────────────────────────────────────────────────
router.get("/options", protect, getCurriculumOptions);
router.get("/insight", protect, getMyInsight);
router.post("/insight", protect, generateInsight);

// ── Admin routes ──────────────────────────────────────────────────────────────
router.get("/admin/list", protect, isAdmin, adminListCurricula);
router.post("/admin/upsert", protect, isAdmin, adminUpsertCurriculum);
router.post("/admin/seed", protect, isAdmin, adminSeedCurricula);
router.delete("/admin/:id", protect, isAdmin, adminDeleteCurriculum);

export default router;