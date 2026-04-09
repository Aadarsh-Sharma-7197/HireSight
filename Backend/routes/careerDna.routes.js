import express from "express";
import { getQuestions, submitAnswers, getReport } from "../controllers/careerDna.controller.js";
import { protect } from "../middleware/auth.middleware.js";

const router = express.Router();
router.get("/questions", protect, getQuestions);
router.post("/submit", protect, submitAnswers);
router.get("/report", protect, getReport);

export default router;
