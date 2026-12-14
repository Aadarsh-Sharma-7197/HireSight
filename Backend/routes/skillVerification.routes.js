import express from "express";
import { protect, authorize } from "../middleware/auth.middleware.js";
import * as skillVerificationController from "../controllers/skillVerification.controller.js";

const router = express.Router();

// All routes are protected
router.use(protect);

// Student routes
router.post(
  "/request",
  authorize("student"),
  skillVerificationController.createRequest,
);
router.get(
  "/my-requests",
  authorize("student"),
  skillVerificationController.getMyRequests,
);
router.get(
  "/my-badges",
  authorize("student"),
  skillVerificationController.getMyBadges,
);
router.patch(
  "/cancel/:id",
  authorize("student"),
  skillVerificationController.cancelRequest,
);

// Interviewer routes
router.get(
  "/pending",
  authorize("interviewer", "admin"),
  skillVerificationController.getPendingRequests,
);
router.get(
  "/assigned",
  authorize("interviewer", "admin"),
  skillVerificationController.getMyAssignedRequests,
);
router.post(
  "/accept/:id",
  authorize("interviewer", "admin"),
  skillVerificationController.acceptRequest,
);
router.post(
  "/decline/:id",
  authorize("interviewer", "admin"),
  skillVerificationController.declineRequest,
);
router.post(
  "/schedule/:id",
  authorize("interviewer", "admin"),
  skillVerificationController.scheduleInterview,
);
router.post(
  "/start/:id",
  authorize("interviewer", "admin"),
  skillVerificationController.startInterview,
);
router.post(
  "/complete/:id",
  authorize("interviewer", "admin"),
  skillVerificationController.completeInterview,
);
router.get(
  "/dashboard-stats",
  authorize("interviewer", "admin"),
  skillVerificationController.getDashboardStats,
);

// Common routes
router.get("/badges", skillVerificationController.getAvailableBadges);
router.get("/request/:id", skillVerificationController.getRequestById);
router.post("/token/:id", skillVerificationController.getVideoRoomToken);

export default router;
