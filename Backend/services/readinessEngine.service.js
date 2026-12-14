import { User } from "../models/user.model.js";
import { CareerDna } from "../models/careerDna.model.js";
import { CurriculumInsight } from "../models/curriculumInsight.model.js";
import { SkillVerificationRequest, StudentBadge } from "../models/skillVerification.model.js";
import { StudentSkillProfile } from "../models/studentSkillProfile.model.js";
import { ReadinessSnapshot } from "../models/readinessSnapshot.model.js";
import { StudentProgress } from "../models/studentProgress.model.js";
import { normalizeSkillName, getRequiredSkillsForRole } from "../utils/skillTaxonomy.js";

export const READINESS_WEIGHTS = {
  technicalAlignment: 0.30,
  verifiedSkills: 0.25,
  projectEvidence: 0.20,
  problemSolving: 0.15,
  interviewPerformance: 0.10,
};

const EVIDENCE_RANK = {
  unknown: 0,
  "self-reported": 1,
  learning: 2,
  demonstrated: 3,
  "practice-assessed": 4,
  "human-verified": 5,
};

/**
 * Builds/updates the unified skill profile from User, Badges, Verifications, and Curriculum.
 */
export async function aggregateStudentSkillProfile(userId) {
  const [user, badges, completedVerifications, curriculum] = await Promise.all([
    User.findById(userId).select("skills socialLinks metrics").lean(),
    StudentBadge.find({ studentId: userId, isValid: true }).populate("badgeId", "name").lean(),
    SkillVerificationRequest.find({ studentId: userId, status: "completed" }).lean(),
    CurriculumInsight.findOne({ userId, status: "completed" }).lean(),
  ]);

  if (!user) throw new Error("Student not found");

  const skillMap = new Map();

  const upsertSkill = (rawName, { proficiency = null, evidenceType, evidenceSource, verificationStatus = "unverified", lastAssessedAt = null }) => {
    const norm = normalizeSkillName(rawName);
    if (!norm) return;
    const existing = skillMap.get(norm.canonicalId);
    if (!existing || EVIDENCE_RANK[evidenceType] >= EVIDENCE_RANK[existing.evidenceType]) {
      skillMap.set(norm.canonicalId, {
        canonicalId: norm.canonicalId,
        displayName: norm.displayName,
        proficiency: proficiency ?? existing?.proficiency ?? null,
        evidenceType,
        evidenceSource,
        verificationStatus: existing?.verificationStatus === "verified" ? "verified" : verificationStatus,
        lastAssessedAt: lastAssessedAt || existing?.lastAssessedAt || null,
      });
    }
  };

  // 1. Self-reported profile skills
  for (const s of user.skills || []) {
    upsertSkill(s, { evidenceType: "self-reported", evidenceSource: "profile" });
  }

  // 2. Curriculum learning topics
  for (const subj of curriculum?.analysis?.focusSubjects || []) {
    for (const t of subj.focusTopics || []) {
      upsertSkill(t, { evidenceType: "learning", evidenceSource: `curriculum:${subj.subjectName}` });
    }
  }

  // 3. Human-verified requests & badges
  for (const req of completedVerifications) {
    for (const s of req.skills || []) {
      upsertSkill(s, {
        proficiency: req.result?.score ?? null,
        evidenceType: req.result?.passed ? "human-verified" : "practice-assessed",
        evidenceSource: `verification:${req.domain}`,
        verificationStatus: req.result?.passed ? "verified" : "unverified",
        lastAssessedAt: req.result?.completedAt || req.updatedAt,
      });
    }
  }

  for (const b of badges) {
    const levelScore = { beginner: 65, intermediate: 78, advanced: 88, expert: 96 }[b.level] || 75;
    if (b.badgeId?.name) {
      upsertSkill(b.badgeId.name, {
        proficiency: levelScore,
        evidenceType: "human-verified",
        evidenceSource: `badge:${b.badgeId.name}`,
        verificationStatus: "verified",
        lastAssessedAt: b.issuedAt,
      });
    }
  }

  const skills = Array.from(skillMap.values());
  const profile = await StudentSkillProfile.findOneAndUpdate(
    { userId },
    { $set: { skills, lastAggregatedAt: new Date() } },
    { upsert: true, new: true },
  );

  return profile;
}

/**
 * Deterministic, explainable placement readiness calculator.
 * Never uses Career DNA confidence as readiness.
 */
export async function calculateReadiness(userId, overrideRole = null) {
  const [user, dna, profile, completedVerifications, badges] = await Promise.all([
    User.findById(userId).select("skills socialLinks metrics").lean(),
    CareerDna.findOne({ userId, status: "completed" }).sort({ createdAt: -1 }).lean(),
    aggregateStudentSkillProfile(userId),
    SkillVerificationRequest.find({ studentId: userId, status: "completed" }).lean(),
    StudentBadge.find({ studentId: userId, isValid: true }).lean(),
  ]);

  const targetRole = overrideRole || dna?.report?.domainFit?.primaryDomain || "Full-Stack Development";
  const required = getRequiredSkillsForRole(targetRole);
  const ownedMap = new Map(profile.skills.map((s) => [s.canonicalId, s]));

  const matchedSkills = [];
  const missingSkills = [];

  for (const reqSkill of required) {
    const norm = normalizeSkillName(reqSkill);
    if (norm && ownedMap.has(norm.canonicalId)) {
      matchedSkills.push(norm.displayName);
    } else {
      missingSkills.push(reqSkill);
    }
  }

  // Heuristic dimension scores (0-100)
  const technicalAlignment = required.length ? Math.round((matchedSkills.length / required.length) * 100) : 0;

  const verifiedSkillCount = profile.skills.filter((s) => s.verificationStatus === "verified").length;
  const verifiedSkills = Math.min(100, verifiedSkillCount * 35 + badges.length * 25);

  const ghRepos = user?.metrics?.githubRepos ?? 0;
  const hasGithub = Boolean(user?.socialLinks?.github);
  const projectEvidence = hasGithub ? Math.min(100, 30 + Math.min(ghRepos, 14) * 5) : 0;

  const lcSolved = user?.metrics?.leetcodeSolved ?? 0;
  const hasLeetcode = Boolean(user?.socialLinks?.leetcode);
  const problemSolving = hasLeetcode ? Math.min(100, 20 + Math.min(Math.round(lcSolved / 5), 80)) : 0;

  const scoredInterviews = completedVerifications.filter((v) => typeof v.result?.score === "number");
  const interviewPerformance = scoredInterviews.length
    ? Math.round(scoredInterviews.reduce((sum, v) => sum + v.result.score, 0) / scoredInterviews.length)
    : 0;

  const overallScore = Math.round(
    technicalAlignment * READINESS_WEIGHTS.technicalAlignment +
      verifiedSkills * READINESS_WEIGHTS.verifiedSkills +
      projectEvidence * READINESS_WEIGHTS.projectEvidence +
      problemSolving * READINESS_WEIGHTS.problemSolving +
      interviewPerformance * READINESS_WEIGHTS.interviewPerformance,
  );

  const missingEvidence = [];
  if (!dna) missingEvidence.push("Career DNA assessment not completed");
  if (!hasGithub) missingEvidence.push("GitHub profile not linked");
  if (!hasLeetcode) missingEvidence.push("LeetCode profile not linked");
  if (badges.length === 0) missingEvidence.push("No human-verified skill badges earned yet");
  if (scoredInterviews.length === 0) missingEvidence.push("No completed verification interviews");

  const evidenceSignals = [Boolean(dna), hasGithub, hasLeetcode, badges.length > 0, scoredInterviews.length > 0];
  const evidenceCoverage = Math.round((evidenceSignals.filter(Boolean).length / evidenceSignals.length) * 100);

  const recommendedActions = [];
  if (missingSkills.length > 0) recommendedActions.push(`Build evidence for missing ${targetRole} skills: ${missingSkills.slice(0, 3).join(", ")}`);
  if (badges.length === 0) recommendedActions.push(`Book a live Skill Verification session for ${targetRole}`);
  if (!hasGithub || !hasLeetcode) recommendedActions.push("Link GitHub and LeetCode profiles to verify project and problem-solving activity");
  if (recommendedActions.length === 0) recommendedActions.push("Maintain momentum and apply to matched campus opportunities");

  const explanation = `Readiness for ${targetRole} is ${overallScore}% (${evidenceCoverage}% evidence coverage). Matched ${matchedSkills.length}/${required.length} core skills; ${missingEvidence.length} evidence gap(s) remain.`;

  const snapshot = await ReadinessSnapshot.create({
    userId,
    targetRole,
    algorithmVersion: "2.0.0",
    overallScore,
    dimensions: {
      technicalAlignment,
      verifiedSkills,
      projectEvidence,
      problemSolving,
      interviewPerformance,
    },
    evidenceCoverage,
    matchedSkills,
    missingSkills,
    missingEvidence,
    recommendedActions,
    explanation,
  });

  await StudentProgress.findOneAndUpdate(
    { userId },
    {
      $set: {
        readinessScore: overallScore,
        careerDnaCompleted: Boolean(dna),
        skillsVerified: badges.length,
        lastActivityDate: new Date(),
      },
    },
    { upsert: true },
  );

  return snapshot;
}
