import express from "express";
import { protect } from "../middleware/auth.middleware.js";
import {
  getDossier,
  getActivities,
  getDashboardStats,
} from "../controllers/dossier.controller.js";

const router = express.Router();

// All routes require authentication
router.use(protect);

// Get full dossier
router.get("/", getDossier);

// Get recent activities
router.get("/activities", getActivities);

// Get lightweight dashboard stats
router.get("/stats", getDashboardStats);

export default router;
