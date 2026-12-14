import crypto from "crypto";
import mongoose from "mongoose";
import {
  SkillVerificationRequest,
  VerificationBadge,
  StudentBadge,
} from "../models/skillVerification.model.js";
import { User } from "../models/user.model.js";

// Score threshold for automatic badge assignment
const BADGE_SCORE_THRESHOLD = 75;

// Mapping of domain names to badge names
const DOMAIN_TO_BADGE_MAP = {
  "Full-Stack Development": "Full-Stack Developer",
  "Frontend Development": "Frontend Developer",
  "Backend Development": "Backend Developer",
  "Data Science & Analytics": "Data Scientist",
  "Machine Learning / AI": "ML/AI Engineer",
  "DevOps & Cloud Engineering": "DevOps Engineer",
  "Mobile App Development": "Mobile Developer",
  "UI/UX Design": "UI/UX Designer",
  Cybersecurity: "Cybersecurity Analyst",
  "Product Management": "Product Manager",
};

// Create a new skill verification request
export async function createVerificationRequest(studentId, requestData) {
  try {
    // Get student profile information
    const student = await User.findById(studentId).select("-password");
    if (!student) {
      throw new Error("Student not found");
    }

    // Check for existing pending requests
    const existingRequest = await SkillVerificationRequest.findOne({
      studentId,
      status: { $in: ["pending", "accepted", "scheduled", "in-progress"] },
    });

    if (existingRequest) {
      throw new Error("You already have an active verification request");
    }

    const request = await SkillVerificationRequest.create({
      studentId,
      skills: requestData.technologies || [],
      domain: requestData.domain,
      technology: requestData.technology || "",
      notes: requestData.notes || "",
      preferredDate: requestData.preferredDate
        ? new Date(requestData.preferredDate)
        : null,
      preferredTime: requestData.preferredTime || "",
      studentProfile: {
        name: student.name,
        email: student.email,
        college: student.college || "",
        branch: student.branch || "",
        year: student.year || 1,
        skills: student.skills || [],
        socialLinks: student.socialLinks || {},
      },
      requestHistory: [
        {
          action: "request_created",
          performedBy: studentId,
          details: `Student submitted verification request for ${requestData.domain}`,
        },
      ],
    });

    return request;
  } catch (error) {
    if (error.message.includes("already have an active verification request")) {
      console.warn(
        `Industrial Alert: ${error.message} (StudentID: ${studentId})`,
      );
    } else {
      console.error("Create Verification Request System Error:", error);
    }
    throw error;
  }
}

// Get all verification requests for a student
export async function getStudentRequests(studentId) {
  try {
    const requests = await SkillVerificationRequest.find({ studentId })
      .sort({ createdAt: -1 })
      .populate("interviewerId", "name email")
      .lean();

    return requests;
  } catch (error) {
    console.error("Get Student Requests Error:", error);
    throw error;
  }
}

// Get all pending requests for interviewers (isolated by demo vs production)
export async function getPendingRequests(filters = {}, isDemo = false) {
  try {
    const query = {
      status: "pending",
      isDemo: isDemo ? true : { $ne: true },
    };

    if (filters.domain) {
      query.domain = filters.domain;
    }

    if (filters.skills && filters.skills.length > 0) {
      query.skills = { $in: filters.skills };
    }

    const requests = await SkillVerificationRequest.find(query)
      .sort({ createdAt: -1 })
      .populate("studentId", "name email")
      .lean();

    return requests;
  } catch (error) {
    console.error("Get Pending Requests Error:", error);
    throw error;
  }
}

// Get requests assigned to an interviewer
export async function getInterviewerRequests(interviewerId, status = null) {
  try {
    const query = { interviewerId };

    if (status) {
      query.status = status;
    }

    const requests = await SkillVerificationRequest.find(query)
      .sort({ createdAt: -1 })
      .populate("studentId", "name email")
      .lean();

    return requests;
  } catch (error) {
    console.error("Get Interviewer Requests Error:", error);
    throw error;
  }
}

// Accept a verification request atomically to prevent concurrent acceptance
export async function acceptRequest(requestId, interviewerId) {
  const roomId = `room-${crypto.randomUUID()}`;
  const updated = await SkillVerificationRequest.findOneAndUpdate(
    { _id: requestId, status: "pending" },
    {
      $set: { interviewerId, status: "accepted", roomId },
      $push: {
        requestHistory: {
          action: "request_accepted",
          performedBy: interviewerId,
          timestamp: new Date(),
          details: "Request accepted and secure room generated",
        },
      },
    },
    { new: true },
  );

  if (!updated) {
    const exists = await SkillVerificationRequest.exists({ _id: requestId });
    throw new Error(exists ? "Request is no longer available" : "Request not found");
  }

  return updated;
}

// Decline a verification request
export async function declineRequest(requestId, interviewerId, reason = "") {
  const request = await SkillVerificationRequest.findById(requestId);
  if (!request) throw new Error("Request not found");

  if (!["pending", "accepted"].includes(request.status)) {
    throw new Error(`Cannot decline request in "${request.status}" state`);
  }

  if (
    request.status === "accepted" &&
    request.interviewerId &&
    request.interviewerId.toString() !== interviewerId.toString()
  ) {
    throw new Error("Unauthorized");
  }

  request.status = "declined";
  request.requestHistory.push({
    action: "request_declined",
    performedBy: interviewerId,
    timestamp: new Date(),
    details: reason || "Interviewer declined the request",
  });

  await request.save();
  return request;
}

// Schedule an interview
export async function scheduleInterview(requestId, interviewerId, scheduleData) {
  const request = await SkillVerificationRequest.findById(requestId);
  if (!request) throw new Error("Request not found");

  if (!request.interviewerId || request.interviewerId.toString() !== interviewerId.toString()) {
    throw new Error("Unauthorized");
  }

  if (!["accepted", "scheduled"].includes(request.status)) {
    throw new Error(`Cannot schedule interview in "${request.status}" state`);
  }

  request.status = "scheduled";
  request.scheduledDate = scheduleData.date;
  request.scheduledTime = scheduleData.time;
  request.meetingLink = scheduleData.meetingLink || request.meetingLink;
  if (!request.roomId) {
    request.roomId = `room-${crypto.randomUUID()}`;
  }
  request.requestHistory.push({
    action: "interview_scheduled",
    performedBy: interviewerId,
    timestamp: new Date(),
    details: `Interview scheduled for ${scheduleData.date} at ${scheduleData.time}`,
  });

  await request.save();
  return request;
}

// Start an interview
export async function startInterview(requestId, interviewerId) {
  const request = await SkillVerificationRequest.findById(requestId);
  if (!request) throw new Error("Request not found");

  if (!request.interviewerId || request.interviewerId.toString() !== interviewerId.toString()) {
    throw new Error("Unauthorized");
  }

  if (request.status === "in-progress") {
    return request;
  }

  if (!["scheduled", "accepted"].includes(request.status)) {
    throw new Error(`Cannot start interview in "${request.status}" state`);
  }

  request.status = "in-progress";
  request.requestHistory.push({
    action: "interview_started",
    performedBy: interviewerId,
    timestamp: new Date(),
    details: "Interview session joined and moved to in-progress",
  });
  await request.save();
  return request;
}

// Complete interview and submit results (idempotent)
export async function completeInterview(requestId, interviewerId, resultData) {
  const request = await SkillVerificationRequest.findById(requestId);
  if (!request) throw new Error("Request not found");

  if (!request.interviewerId || request.interviewerId.toString() !== interviewerId.toString()) {
    throw new Error("Unauthorized");
  }

  if (request.status === "completed") {
    return request;
  }

  if (!["accepted", "scheduled", "in-progress"].includes(request.status)) {
    throw new Error(`Cannot complete interview in "${request.status}" state`);
  }

  const score = resultData.score;
  if (score !== undefined && score !== null) {
    if (typeof score !== "number" || Number.isNaN(score) || score < 0 || score > 100) {
      throw new Error("Score must be a number between 0 and 100");
    }
  }

  const metrics = resultData.metrics || {
    technical: 0,
    communication: 0,
    problemSolving: 0,
    readiness: 0,
  };
  for (const k of ["technical", "communication", "problemSolving", "readiness"]) {
    const val = Number(metrics[k] ?? 0);
    if (Number.isNaN(val) || val < 0 || val > 5) {
      throw new Error(`Metric "${k}" must be between 0 and 5`);
    }
  }

  const passed =
    resultData.passed !== undefined
      ? Boolean(resultData.passed)
      : score !== null && score !== undefined && score >= BADGE_SCORE_THRESHOLD;

  let assignedBadges = [];
  if (passed && score !== null && score !== undefined && score >= BADGE_SCORE_THRESHOLD) {
    const badgeName = DOMAIN_TO_BADGE_MAP[request.domain];
    if (badgeName) {
      let level = "intermediate";
      if (score >= 95) level = "expert";
      else if (score >= 85) level = "advanced";

      await assignBadgeToStudent(request.studentId, badgeName, level, interviewerId, requestId);
      assignedBadges = [{ name: badgeName, level, issuedAt: new Date() }];
    }
  }

  request.status = "completed";
  request.result = {
    passed,
    badges: assignedBadges,
    feedback: resultData.feedback || "",
    strengths: Array.isArray(resultData.strengths) ? resultData.strengths : [],
    areasToImprove: Array.isArray(resultData.areasToImprove) ? resultData.areasToImprove : [],
    metrics,
    score: score ?? null,
    completedAt: new Date(),
  };
  request.requestHistory.push({
    action: "interview_completed",
    performedBy: interviewerId,
    timestamp: new Date(),
    details: `Interview completed. Result: ${passed ? "Passed" : "Failed"}. Score: ${score ?? "N/A"}`,
  });

  await request.save();
  return request;
}

// Assign badge to student
async function assignBadgeToStudent(
  studentId,
  badgeName,
  level,
  issuedBy,
  requestId,
) {
  try {
    // Find or create badge
    let badge = await VerificationBadge.findOne({ name: badgeName });

    if (!badge) {
      badge = await VerificationBadge.create({
        name: badgeName,
        description: `Verified skill in ${badgeName}`,
        category: "technical",
      });
    }

    // Check if student already has this badge
    const existingBadge = await StudentBadge.findOne({
      studentId,
      badgeId: badge._id,
    });

    if (existingBadge) {
      // Update level if new level is higher
      const levels = ["beginner", "intermediate", "advanced", "expert"];
      if (levels.indexOf(level) > levels.indexOf(existingBadge.level)) {
        existingBadge.level = level;
        existingBadge.issuedBy = issuedBy;
        existingBadge.issuedAt = new Date();
        await existingBadge.save();
      }
    } else {
      // Create new student badge
      await StudentBadge.create({
        studentId,
        badgeId: badge._id,
        level,
        issuedBy,
        requestId,
      });
    }
  } catch (error) {
    console.error("Assign Badge Error:", error);
    throw error;
  }
}

// Get all badges for a student
export async function getStudentBadges(studentId) {
  try {
    const badges = await StudentBadge.find({ studentId, isValid: true })
      .populate("badgeId", "name description category icon color")
      .populate("issuedBy", "name")
      .sort({ issuedAt: -1 })
      .lean();

    return badges;
  } catch (error) {
    console.error("Get Student Badges Error:", error);
    throw error;
  }
}

// Get available badges
export async function getAvailableBadges() {
  try {
    const badges = await VerificationBadge.find({ isActive: true })
      .sort({ category: 1, name: 1 })
      .lean();

    return badges;
  } catch (error) {
    console.error("Get Available Badges Error:", error);
    throw error;
  }
}

// Get request statistics for interviewer dashboard
export async function getInterviewerStats(interviewerId) {
  try {
    const total = await SkillVerificationRequest.countDocuments({
      interviewerId,
    });
    const active = await SkillVerificationRequest.countDocuments({
      interviewerId,
      status: { $in: ["accepted", "scheduled", "in-progress"] },
    });
    const completed = await SkillVerificationRequest.countDocuments({
      interviewerId,
      status: "completed",
    });
    const badgesAssigned = await StudentBadge.countDocuments({
      issuedBy: interviewerId,
    });

    const statusStats = await SkillVerificationRequest.aggregate([
      { $match: { interviewerId: new mongoose.Types.ObjectId(interviewerId) } },
      {
        $group: {
          _id: "$status",
          count: { $sum: 1 },
        },
      },
    ]);

    return {
      total,
      active,
      completed,
      badgesAssigned,
      byStatus: statusStats.reduce((acc, curr) => {
        acc[curr._id] = curr.count;
        return acc;
      }, {}),
    };
  } catch (error) {
    console.error("Get Interviewer Stats Error:", error);
    throw error;
  }
}

// Cancel a request (by student)
export async function cancelRequest(requestId, studentId) {
  try {
    const request = await SkillVerificationRequest.findById(requestId);

    if (!request) {
      throw new Error("Request not found");
    }

    if (request.studentId.toString() !== studentId.toString()) {
      throw new Error("Unauthorized");
    }

    if (!["pending", "accepted", "scheduled"].includes(request.status)) {
      throw new Error("Cannot cancel request at this stage");
    }

    request.status = "cancelled";
    request.requestHistory.push({
      action: "request_cancelled",
      performedBy: studentId,
      details: "Student cancelled the request",
    });

    await request.save();
    return request;
  } catch (error) {
    console.error("Cancel Request Error:", error);
    throw error;
  }
}

// Get a single request by ID
export async function getRequestById(requestId) {
  try {
    const request = await SkillVerificationRequest.findById(requestId)
      .populate("studentId", "name email")
      .populate("interviewerId", "name email")
      .lean();

    return request;
  } catch (error) {
    console.error("Get Request By ID Error:", error);
    throw error;
  }
}
