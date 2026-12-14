import * as skillVerificationService from "../services/skillVerification.service.js";
import { generateZegoToken04 } from "../utils/zegoToken.js";

// Student: Create a new verification request
export const createRequest = async (req, res) => {
  try {
    const {
      technologies,
      domain,
      technology,
      notes,
      preferredDate,
      preferredTime,
    } = req.body;

    if (!domain) {
      return res.status(400).json({ message: "Domain is required" });
    }

    const request = await skillVerificationService.createVerificationRequest(
      req.user._id,
      { technologies, domain, technology, notes, preferredDate, preferredTime },
    );

    res.status(201).json({
      message: "Verification request submitted successfully",
      request,
    });
  } catch (error) {
    console.error("Create Request Error:", error);
    res.status(400).json({ message: error.message });
  }
};

// Student: Get my verification requests
export const getMyRequests = async (req, res) => {
  try {
    const requests = await skillVerificationService.getStudentRequests(
      req.user._id,
    );
    res.json({ requests });
  } catch (error) {
    console.error("Get My Requests Error:", error);
    res.status(500).json({ message: error.message });
  }
};

// Student: Cancel a request
export const cancelRequest = async (req, res) => {
  try {
    const { id } = req.params;
    const request = await skillVerificationService.cancelRequest(
      id,
      req.user._id,
    );
    res.json({ message: "Request cancelled successfully", request });
  } catch (error) {
    console.error("Cancel Request Error:", error);
    res.status(400).json({ message: error.message });
  }
};

// Student: Get my earned badges
export const getMyBadges = async (req, res) => {
  try {
    const badges = await skillVerificationService.getStudentBadges(
      req.user._id,
    );
    res.json({ badges });
  } catch (error) {
    console.error("Get My Badges Error:", error);
    res.status(500).json({ message: error.message });
  }
};

// Interviewer: Get pending requests
export const getPendingRequests = async (req, res) => {
  try {
    const { domain, skills } = req.query;
    const filters = {};

    if (domain) filters.domain = domain;
    if (skills) filters.skills = skills.split(",");

    const requests = await skillVerificationService.getPendingRequests(
      filters,
      Boolean(req.user?.isDemo),
    );
    res.json({ requests });
  } catch (error) {
    console.error("Get Pending Requests Error:", error);
    res.status(500).json({ message: error.message });
  }
};

// Interviewer: Get my assigned requests
export const getMyAssignedRequests = async (req, res) => {
  try {
    const { status } = req.query;
    const requests = await skillVerificationService.getInterviewerRequests(
      req.user._id,
      status,
    );
    res.json({ requests });
  } catch (error) {
    console.error("Get My Assigned Requests Error:", error);
    res.status(500).json({ message: error.message });
  }
};

// Interviewer: Accept a request
export const acceptRequest = async (req, res) => {
  try {
    const { id } = req.params;
    const request = await skillVerificationService.acceptRequest(
      id,
      req.user._id,
    );
    res.json({ message: "Request accepted successfully", request });
  } catch (error) {
    console.error("Accept Request Error:", error);
    res.status(400).json({ message: error.message });
  }
};

// Interviewer: Decline a request
export const declineRequest = async (req, res) => {
  try {
    const { id } = req.params;
    const { reason } = req.body;
    const request = await skillVerificationService.declineRequest(
      id,
      req.user._id,
      reason,
    );
    res.json({ message: "Request declined", request });
  } catch (error) {
    console.error("Decline Request Error:", error);
    res.status(400).json({ message: error.message });
  }
};

// Interviewer: Schedule interview
export const scheduleInterview = async (req, res) => {
  try {
    const { id } = req.params;
    const { date, time, meetingLink, roomId } = req.body;

    if (!date || !time) {
      return res.status(400).json({ message: "Date and time are required" });
    }

    const request = await skillVerificationService.scheduleInterview(
      id,
      req.user._id,
      { date, time, meetingLink, roomId },
    );

    res.json({ message: "Interview scheduled successfully", request });
  } catch (error) {
    console.error("Schedule Interview Error:", error);
    res.status(400).json({ message: error.message });
  }
};

// Interviewer: Start interview
export const startInterview = async (req, res) => {
  try {
    const { id } = req.params;
    const request = await skillVerificationService.startInterview(
      id,
      req.user._id,
    );
    res.json({ message: "Interview started", request });
  } catch (error) {
    console.error("Start Interview Error:", error);
    res.status(400).json({ message: error.message });
  }
};

// Interviewer: Complete interview and submit results
export const completeInterview = async (req, res) => {
  try {
    const { id } = req.params;
    const { passed, badges, feedback, strengths, areasToImprove, score } =
      req.body;

    if (passed === undefined) {
      return res.status(400).json({ message: "Pass/fail status is required" });
    }

    const request = await skillVerificationService.completeInterview(
      id,
      req.user._id,
      { passed, badges, feedback, strengths, areasToImprove, score },
    );

    res.json({ message: "Interview completed successfully", request });
  } catch (error) {
    console.error("Complete Interview Error:", error);
    res.status(400).json({ message: error.message });
  }
};

// Interviewer: Get dashboard stats
export const getDashboardStats = async (req, res) => {
  try {
    const stats = await skillVerificationService.getInterviewerStats(
      req.user._id,
    );
    res.json({ stats });
  } catch (error) {
    console.error("Get Dashboard Stats Error:", error);
    res.status(500).json({ message: error.message });
  }
};

// Get available badges
export const getAvailableBadges = async (req, res) => {
  try {
    const badges = await skillVerificationService.getAvailableBadges();
    res.json({ badges });
  } catch (error) {
    console.error("Get Available Badges Error:", error);
    res.status(500).json({ message: error.message });
  }
};

// Get request by ID (for both student and interviewer)
export const getRequestById = async (req, res) => {
  try {
    const { id } = req.params;
    const request = await skillVerificationService.getRequestById(id);

    if (!request) {
      return res.status(404).json({ message: "Request not found" });
    }

    // Check authorization
    const isAuthorized =
      request.studentId._id.toString() === req.user._id.toString() ||
      (request.interviewerId &&
        request.interviewerId._id.toString() === req.user._id.toString()) ||
      req.user.role === "admin";

    if (!isAuthorized) {
      return res.status(403).json({ message: "Unauthorized" });
    }

    res.json({ request });
  } catch (error) {
    console.error("Get Request By ID Error:", error);
    res.status(500).json({ message: error.message });
  }
};

// Generate server-side ZegoCloud video room token for authorized participants
export const getVideoRoomToken = async (req, res) => {
  try {
    const { id } = req.params;
    const request = await skillVerificationService.getRequestById(id);

    if (!request) {
      return res.status(404).json({ message: "Verification request not found" });
    }

    const isAuthorized =
      request.studentId._id.toString() === req.user._id.toString() ||
      (request.interviewerId &&
        request.interviewerId._id.toString() === req.user._id.toString()) ||
      req.user.role === "admin";

    if (!isAuthorized) {
      return res.status(403).json({ message: "Unauthorized for this interview room" });
    }

    const appId = process.env.ZEGO_APP_ID;
    const secret = process.env.ZEGO_SERVER_SECRET;
    if (!appId || !secret) {
      return res.status(503).json({ message: "Video service credentials are not configured on the server." });
    }

    const roomId = request.roomId || `room-${id}`;
    const token = generateZegoToken04({
      appId,
      userId: req.user._id.toString(),
      secret,
      roomId,
      effectiveTimeInSeconds: 7200,
    });

    res.json({ appId: Number(appId), token, roomId });
  } catch (error) {
    console.error("Video Room Token Error:", error);
    res.status(500).json({ message: error.message });
  }
};
