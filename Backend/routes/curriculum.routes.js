import express from "express";
import { protect } from "../middleware/auth.middleware.js";
import { getMyInsight, generateInsight } from "../controllers/curriculum.controller.js";

const router = express.Router();

router.get("/insight", protect, getMyInsight);
router.post("/insight", protect, generateInsight);

export default router;