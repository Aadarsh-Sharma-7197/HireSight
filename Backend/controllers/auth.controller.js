import { User } from "../models/user.model.js";
import { z } from "zod";
import bcrypt from "bcrypt";
import generateToken, { getCookieOptions } from "../utils/generateToken.js";
import { ActivityLog } from "../models/activityLog.model.js";
import { syncStudentMetrics } from "../services/studentMetrics.service.js";
import { Roadmap } from "../models/roadmap.model.js";
import { JobApplication } from "../models/jobApplication.model.js";
import { getOrBuildRoadmap } from "../services/roadmap.service.js";

const registerUser = async (req, res) => {
  const registerSchema = z.object({
    name: z.string().min(3, "Name must be at least 3 characters"),
    email: z
      .string()
      .email("Invalid email")
      .refine((val) => val.endsWith("@its.edu.in"), {
        message: "Only @its.edu.in emails are allowed",
      }),
    password: z.string().min(8, "Password must be at least 8 characters"),
    role: z.enum(["user", "student"]).default("student"),
  });

  try {
    const validation = registerSchema.safeParse(req.body);
    if (!validation.success) {
      return res.status(400).json({ errors: validation.error.format() });
    }
    const { name, email, password, role } = validation.data;

    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 16);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role,
    });

    generateToken(res, user._id, user.role);

    res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const loginUser = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });

    if (user && (await user.matchPassword(password))) {
      generateToken(res, user._id, user.role);
      res.json({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        isDemo: Boolean(user.isDemo),
        college: user.college || "",
      });
    } else {
      res.status(401).json({ message: "Invalid email or password" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const logoutUser = (req, res) => {
  const opts = getCookieOptions();
  res.cookie("jwt", "", {
    httpOnly: opts.httpOnly,
    secure: opts.secure,
    sameSite: opts.sameSite,
    expires: new Date(0),
  });
  res.status(200).json({ message: "Logged out successfully" });
};

const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select("-password");
    if (user) {
      res.json(user);
    } else {
      res.status(404).json({ message: "User not found" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    if (user) {
      // Update social links
      if (req.body.socialLinks) {
        user.socialLinks = {
          ...user.socialLinks,
          ...req.body.socialLinks,
        };

        // Log social link activity
        const links = Object.entries(req.body.socialLinks)
          .filter(([_, value]) => value)
          .map(([key]) => key);

        if (links.length > 0) {
          await ActivityLog.create({
            userId: user._id,
            activityType: "social_link_added",
            title: `Updated ${links.join(", ")} profile(s)`,
            description: `Connected ${links.length} social profile(s)`,
            metadata: { links },
          });
        }
      }

      // Update profile fields
      if (req.body.name) user.name = req.body.name;
      if (req.body.college !== undefined) user.college = req.body.college;
      if (req.body.branch !== undefined) user.branch = req.body.branch;
      if (req.body.year !== undefined) user.year = req.body.year;
      if (req.body.semester !== undefined) user.semester = req.body.semester;
      if (req.body.phone !== undefined) user.phone = req.body.phone;
      if (req.body.bio !== undefined) user.bio = req.body.bio;
      if (req.body.skills !== undefined) user.skills = req.body.skills;

      const updatedUser = await user.save();

      if (req.body.socialLinks && updatedUser.role === "student") {
        try {
          const syncedMetrics = await syncStudentMetrics(updatedUser._id);
          if (syncedMetrics) updatedUser.metrics = syncedMetrics;
        } catch (syncErr) {
          console.error("Auto metrics sync failed:", syncErr.message);
        }
      }

      res.json({
        _id: updatedUser._id,
        name: updatedUser.name,
        email: updatedUser.email,
        role: updatedUser.role,
        socialLinks: updatedUser.socialLinks,
        metrics: updatedUser.metrics,
        college: updatedUser.college,
        branch: updatedUser.branch,
        year: updatedUser.year,
        semester: updatedUser.semester,
        phone: updatedUser.phone,
        bio: updatedUser.bio,
        skills: updatedUser.skills,
      });
    } else {
      res.status(404).json({ message: "User not found" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const DEMO_EMAIL_BY_ROLE = {
  student: "demo.student@demo.hiresight.in",
  student_aiml: "demo.aiml@demo.hiresight.in",
  student_beginner: "demo.beginner@demo.hiresight.in",
  placement_officer: "demo.tpo@demo.hiresight.in",
  interviewer: "demo.interviewer@demo.hiresight.in",
  recruiter: "demo.recruiter@demo.hiresight.in",
  admin: "demo.admin@demo.hiresight.in",
};

const demoLogin = async (req, res) => {
  try {
    const roleKey = String(req.body?.role || "student").trim();
    const demoEmail = DEMO_EMAIL_BY_ROLE[roleKey];
    if (!demoEmail) {
      return res.status(400).json({ message: "Unsupported demo role requested." });
    }

    const user = await User.findOne({ email: demoEmail, isDemo: true });
    if (!user) {
      return res.status(404).json({
        message: "Demo account not seeded yet. Run npm run seed:demo in Backend.",
      });
    }

    generateToken(res, user._id, user.role);
    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      isDemo: true,
      college: user.college || "",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const resetDemoSession = async (req, res) => {
  try {
    if (!req.user?.isDemo) {
      return res.status(403).json({ message: "Reset is only permitted for demo accounts." });
    }

    if (req.user.role === "student") {
      await Roadmap.deleteOne({ userId: req.user._id });
      await getOrBuildRoadmap(req.user._id, { regenerate: true });
      await JobApplication.deleteMany({ userId: req.user._id, source: "Demo Sandbox" });
    }

    res.status(200).json({ message: "Demo workspace reset to showcase defaults." });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export { registerUser, loginUser, logoutUser, getProfile, updateProfile, demoLogin, resetDemoSession };
