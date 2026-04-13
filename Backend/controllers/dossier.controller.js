import { generateDossier } from "../services/dossier.service.js";
import { ActivityLog } from "../models/activityLog.model.js";
import { StudentProgress } from "../models/studentProgress.model.js";

// Get student dossier/analytics
export const getDossier = async (req, res) => {
  try {
    const userId = req.user._id;
    const dossier = await generateDossier(userId);

    res.status(200).json({ dossier });
  } catch (err) {
    console.error("Get Dossier Error:", err);
    res.status(500).json({ message: "Failed to generate dossier" });
  }
};

// Get recent activities
export const getActivities = async (req, res) => {
  try {
    const userId = req.user._id;
    const { limit = 20, page = 1 } = req.query;

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const activities = await ActivityLog.find({ userId })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit))
      .lean();

    const total = await ActivityLog.countDocuments({ userId });

    res.status(200).json({
      activities,
      pagination: {
        total,
        page: parseInt(page),
        limit: parseInt(limit),
        pages: Math.ceil(total / parseInt(limit)),
      },
    });
  } catch (err) {
    console.error("Get Activities Error:", err);
    res.status(500).json({ message: "Failed to fetch activities" });
  }
};

// Get dashboard stats (lightweight version)
export const getDashboardStats = async (req, res) => {
  try {
    const userId = req.user._id;

    // Fetch in parallel for performance
    const [careerDna, curriculumInsight, recentActivities] = await Promise.all([
      import("../models/careerDna.model.js").then((m) =>
        m.CareerDna.findOne({ userId, status: "completed" })
          .sort({ createdAt: -1 })
          .lean(),
      ),
      import("../models/curriculumInsight.model.js").then((m) =>
        m.CurriculumInsight.findOne({ userId, status: "completed" }).lean(),
      ),
      ActivityLog.find({ userId }).sort({ createdAt: -1 }).limit(5).lean(),
    ]);

    // Calculate stats
    const stats = {
      careerDna: {
        completed: !!careerDna,
        primaryDomain: careerDna?.report?.domainFit?.primaryDomain || null,
        confidence: careerDna?.report?.domainFit?.confidence || 0,
      },
      curriculumInsight: {
        completed: !!curriculumInsight,
        targetCareer: curriculumInsight?.targetCareer || null,
      },
      recentActivities: recentActivities.map((a) => ({
        type: a.activityType,
        title: a.title,
        description: a.description,
        date: a.createdAt,
      })),
    };

    // Calculate readiness score
    let readinessScore = 0;
    if (stats.careerDna.completed) readinessScore += 40;
    if (stats.curriculumInsight.completed) readinessScore += 30;
    readinessScore += Math.min(stats.recentActivities.length * 6, 30);
    readinessScore = Math.round(Math.min(readinessScore, 100));

    stats.readinessScore = readinessScore;

    res.status(200).json({ stats });
  } catch (err) {
    console.error("Get Dashboard Stats Error:", err);
    res.status(500).json({ message: "Failed to fetch dashboard stats" });
  }
};
