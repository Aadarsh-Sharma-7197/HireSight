import mongoose from "mongoose";

const skillVerificationRequestSchema = new mongoose.Schema(
  {
    studentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    interviewerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },
    skills: [
      {
        type: String,
        default: [],
      },
    ],
    domain: {
      type: String,
      required: true,
    },
    isDemo: { type: Boolean, default: false, index: true },
    technology: {
      type: String,
      default: "",
    },
    notes: {
      type: String,
      default: "",
    },
    status: {
      type: String,
      enum: [
        "pending",
        "accepted",
        "scheduled",
        "in-progress",
        "completed",
        "declined",
        "cancelled",
      ],
      default: "pending",
    },
    scheduledDate: {
      type: Date,
      default: null,
    },
    scheduledTime: {
      type: String,
      default: null,
    },
    preferredDate: {
      type: Date,
      default: null,
    },
    preferredTime: {
      type: String,
      default: null,
    },
    meetingLink: {
      type: String,
      default: null,
    },
    roomId: {
      type: String,
      default: null,
    },
    result: {
      passed: {
        type: Boolean,
        default: null,
      },
      badges: [
        {
          name: String,
          level: {
            type: String,
            enum: ["beginner", "intermediate", "advanced", "expert"],
          },
          issuedAt: {
            type: Date,
            default: Date.now,
          },
        },
      ],
      feedback: {
        type: String,
        default: "",
      },
      strengths: [String],
      areasToImprove: [String],
      metrics: {
        technical: { type: Number, min: 0, max: 5, default: 0 },
        communication: { type: Number, min: 0, max: 5, default: 0 },
        problemSolving: { type: Number, min: 0, max: 5, default: 0 },
        readiness: { type: Number, min: 0, max: 5, default: 0 },
      },
      score: {
        type: Number,
        min: 0,
        max: 100,
        default: null,
      },
      completedAt: {
        type: Date,
        default: null,
      },
    },
    studentProfile: {
      name: String,
      email: String,
      college: String,
      branch: String,
      year: Number,
      skills: [String],
      socialLinks: {
        github: String,
        linkedin: String,
        leetcode: String,
      },
    },
    requestHistory: [
      {
        action: String,
        performedBy: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "User",
        },
        timestamp: {
          type: Date,
          default: Date.now,
        },
        details: String,
      },
    ],
  },
  {
    timestamps: true,
  },
);

// Index for efficient querying
skillVerificationRequestSchema.index({ studentId: 1, status: 1 });
skillVerificationRequestSchema.index({ interviewerId: 1, status: 1 });
skillVerificationRequestSchema.index({ createdAt: -1 });

export const SkillVerificationRequest = mongoose.model(
  "SkillVerificationRequest",
  skillVerificationRequestSchema,
);

// Schema for verification badges that can be assigned
const verificationBadgeSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
    },
    description: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      required: true,
      enum: ["technical", "soft-skill", "domain-specific", "framework", "tool"],
    },
    icon: {
      type: String,
      default: "badge",
    },
    color: {
      type: String,
      default: "#3B82F6",
    },
    requirements: {
      type: String,
      default: "",
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  },
);

export const VerificationBadge = mongoose.model(
  "VerificationBadge",
  verificationBadgeSchema,
);

// Schema to track student earned badges
const studentBadgeSchema = new mongoose.Schema(
  {
    studentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    badgeId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "VerificationBadge",
      required: true,
    },
    level: {
      type: String,
      enum: ["beginner", "intermediate", "advanced", "expert"],
      required: true,
    },
    issuedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    issuedAt: {
      type: Date,
      default: Date.now,
    },
    requestId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "SkillVerificationRequest",
      required: true,
    },
    isValid: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  },
);

studentBadgeSchema.index({ studentId: 1, badgeId: 1 }, { unique: true });

export const StudentBadge = mongoose.model("StudentBadge", studentBadgeSchema);
