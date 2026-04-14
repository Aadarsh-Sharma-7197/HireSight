import express from "express";
import { protect } from "../middleware/auth.middleware.js";
import {
  getStudentCompanies,
  getStudentCompanyDomains
} from "../controllers/studentCompanies.controller.js";

const router = express.Router();

// Middleware to ensure only students can access their company recommendations
const isStudent = (req, res, next) => {
  if (req.user && req.user.role === "student") return next();
  res.status(403).json({ message: "Access restricted to students." });
};

// Get available Career DNA domains
router.get("/domains", protect, isStudent, getStudentCompanyDomains);

// Get company recommendations for a specific domain
router.get("/:domain", protect, isStudent, getStudentCompanies);

export default router;