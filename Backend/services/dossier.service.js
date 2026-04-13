import { CareerDna } from "../models/careerDna.model.js";
import { CurriculumInsight } from "../models/curriculumInsight.model.js";
import { ActivityLog } from "../models/activityLog.model.js";

export async function generateDossier(userId) {
  try {
    // Fetch all student data
    const [careerDna, curriculumInsight, activityLogs] = await Promise.all([
      CareerDna.findOne({ userId, status: "completed" })
        .sort({ createdAt: -1 })
        .lean(),
      CurriculumInsight.findOne({ userId, status: "completed" }).lean(),
      ActivityLog.find({ userId }).sort({ createdAt: -1 }).limit(50).lean(),
    ]);

    // Calculate statistics
    const stats = {
      careerDnaCompleted: !!careerDna,
      curriculumInsightCompleted: !!curriculumInsight,
      totalActivities: activityLogs.length,
      lastActivityDate: activityLogs.length ? activityLogs[0].createdAt : null,
    };

    // Calculate readiness score
    let readinessScore = 0;
    if (stats.careerDnaCompleted) readinessScore += 40;
    if (stats.curriculumInsightCompleted) readinessScore += 30;
    readinessScore += Math.min(stats.totalActivities * 3, 30);
    readinessScore = Math.round(Math.min(readinessScore, 100));

    return {
      stats,
      readinessScore,
      careerDna: careerDna
        ? {
            primaryDomain: careerDna.report?.domainFit?.primaryDomain,
            confidence: careerDna.report?.domainFit?.confidence,
            strengths: careerDna.report?.strengths,
            roadmap: careerDna.report?.roadmap,
          }
        : null,
      curriculumInsight: curriculumInsight
        ? {
            targetCareer: curriculumInsight.targetCareer,
            summary: curriculumInsight.analysis?.summary,
            focusSubjects: curriculumInsight.analysis?.focusSubjects?.slice(
              0,
              5,
            ),
            quickWins: curriculumInsight.analysis?.quickWins,
          }
        : null,
      recentActivities: activityLogs.slice(0, 20).map((log) => ({
        type: log.activityType,
        title: log.title,
        description: log.description,
        date: log.createdAt,
      })),
    };
  } catch (err) {
    console.error("Dossier Generation Error:", err);
    throw new Error("Failed to generate dossier");
  }
}
