import dotenv from "dotenv";
import dbConnection from "../config/dbConnection.js";
import { User } from "../models/user.model.js";
import { CareerDna } from "../models/careerDna.model.js";
import { CurriculumInsight } from "../models/curriculumInsight.model.js";
import { SkillVerificationRequest, StudentBadge } from "../models/skillVerification.model.js";
import { CompanyFeedback } from "../models/companyFeedback.model.js";
import { GapReport } from "../models/gapReport.model.js";
import { TpoReport } from "../models/tpoReport.model.js";
import { TrainingIntervention } from "../models/trainingIntervention.model.js";
import { JobApplication } from "../models/jobApplication.model.js";
import { ActivityLog } from "../models/activityLog.model.js";
import { ReadinessSnapshot } from "../models/readinessSnapshot.model.js";
import { StudentSkillProfile } from "../models/studentSkillProfile.model.js";
import { Roadmap } from "../models/roadmap.model.js";
import { StudentProgress } from "../models/studentProgress.model.js";
import { KnowledgeDocument } from "../models/knowledgeDocument.model.js";
import { KnowledgeChunk } from "../models/knowledgeChunk.model.js";
import { DEMO_INSTITUTION, runDemoSeed } from "./seedDemo.js";

dotenv.config();

async function resetDemoWorkspace() {
  await dbConnection();
  console.log("Cleaning up ONLY demo records (production records untouched)...");

  const demoUsers = await User.find({
    $or: [{ isDemo: true }, { email: /@demo\.hiresight\.in$/i }],
  }).select("_id");
  const demoUserIds = demoUsers.map((u) => u._id);

  if (demoUserIds.length > 0) {
    await Promise.all([
      CareerDna.deleteMany({ userId: { $in: demoUserIds } }),
      CurriculumInsight.deleteMany({ userId: { $in: demoUserIds } }),
      StudentBadge.deleteMany({ studentId: { $in: demoUserIds } }),
      JobApplication.deleteMany({ userId: { $in: demoUserIds } }),
      ActivityLog.deleteMany({ userId: { $in: demoUserIds } }),
      ReadinessSnapshot.deleteMany({ userId: { $in: demoUserIds } }),
      StudentSkillProfile.deleteMany({ userId: { $in: demoUserIds } }),
      Roadmap.deleteMany({ userId: { $in: demoUserIds } }),
      StudentProgress.deleteMany({ userId: { $in: demoUserIds } }),
    ]);
  }

  await Promise.all([
    SkillVerificationRequest.deleteMany({ isDemo: true }),
    CompanyFeedback.deleteMany({ isDemo: true }),
    GapReport.deleteMany({ isDemo: true }),
    TpoReport.deleteMany({ isDemo: true }),
    TrainingIntervention.deleteMany({ isDemo: true }),
    KnowledgeChunk.deleteMany({ institution: DEMO_INSTITUTION }),
    KnowledgeDocument.deleteMany({ institution: DEMO_INSTITUTION }),
    User.deleteMany({ _id: { $in: demoUserIds } }),
  ]);

  console.log(`Removed ${demoUserIds.length} demo user(s) and associated demo records.`);
  await runDemoSeed();
  process.exit(0);
}

resetDemoWorkspace().catch((err) => {
  console.error("Demo reset failed:", err);
  process.exit(1);
});
