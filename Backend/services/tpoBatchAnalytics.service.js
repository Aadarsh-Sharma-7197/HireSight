import { CareerDna } from "../models/careerDna.model.js";
import { User } from "../models/user.model.js";
import { SkillVerificationRequest, StudentBadge } from "../models/skillVerification.model.js";
import { StudentProgress } from "../models/studentProgress.model.js";

export async function getBatchStatsData({ branch, year, domain, institution, isDemo = false } = {}) {
  const studentQuery = {
    role: "student",
    isDemo: isDemo ? true : { $ne: true },
  };
  if (branch) studentQuery.branch = branch;
  if (year) studentQuery.year = Number(year);
  if (institution) studentQuery.college = institution;

  const students = await User.find(studentQuery)
    .select("_id name email college branch year semester socialLinks metrics metricsMeta")
    .lean();
  const studentIds = students.map((s) => s._id);

  const [careerDnaRecords, passedVerifications, studentBadges, progressRecords] = await Promise.all([
    CareerDna.find({ userId: { $in: studentIds }, status: "completed" }).lean(),
    SkillVerificationRequest.find({
      studentId: { $in: studentIds },
      status: "completed",
      "result.passed": true,
    })
      .select("studentId result.score")
      .lean(),
    StudentBadge.find({ studentId: { $in: studentIds }, isValid: true })
      .select("studentId")
      .lean(),
    StudentProgress.find({ userId: { $in: studentIds } })
      .select("userId readinessScore")
      .lean(),
  ]);

  const dnaMap = {};
  for (const rec of careerDnaRecords) {
    dnaMap[rec.userId.toString()] = rec;
  }

  const verifiedStudentSet = new Set();
  const interviewScores = {};
  for (const v of passedVerifications) {
    const sid = v.studentId.toString();
    verifiedStudentSet.add(sid);
    if (typeof v.result?.score === "number") {
      interviewScores[sid] = Math.max(interviewScores[sid] ?? 0, v.result.score);
    }
  }
  const badgeCountMap = {};
  for (const b of studentBadges) {
    const sid = b.studentId.toString();
    verifiedStudentSet.add(sid);
    badgeCountMap[sid] = (badgeCountMap[sid] || 0) + 1;
  }

  const progressMap = {};
  for (const p of progressRecords) {
    progressMap[p.userId.toString()] = p.readinessScore ?? 0;
  }

  const enriched = students.map((student) => {
    const sid = student._id.toString();
    const dna = dnaMap[sid];
    const primaryDomain = dna?.report?.domainFit?.primaryDomain || null;
    const domainConfidence = dna?.report?.domainFit?.confidence || 0;
    const hasCareerDna = !!dna;
    const isSkillVerified = verifiedStudentSet.has(sid);
    const readinessScore = progressMap[sid] ?? (isSkillVerified ? (interviewScores[sid] || 70) : 0);

    return {
      _id: student._id,
      name: student.name,
      email: student.email,
      college: student.college || "",
      branch: student.branch || "",
      year: student.year || null,
      primaryDomain,
      confidence: domainConfidence,
      domainConfidence,
      readinessScore,
      hasCareerDna,
      isSkillVerified,
      verifiedBadgeCount: badgeCountMap[sid] || 0,
      strengths: dna?.report?.strengths || [],
      thinkingStyle: dna?.report?.thinkingStyle || null,
      socialLinks: student.socialLinks || {},
      metrics: student.metrics || { githubRepos: 0, leetcodeSolved: 0, linkedinConnections: null },
      metricsMeta: student.metricsMeta || {},
    };
  });

  const filtered = domain ? enriched.filter((s) => s.primaryDomain === domain) : enriched;

  const domainCounts = {};
  let careerDnaCompletedCount = 0;
  let skillVerifiedCount = 0;
  let totalDomainConfidence = 0;
  let totalReadiness = 0;
  let readinessCount = 0;

  for (const s of filtered) {
    if (s.hasCareerDna) {
      careerDnaCompletedCount++;
      totalDomainConfidence += s.domainConfidence;
    }
    if (s.isSkillVerified) {
      skillVerifiedCount++;
    }
    if (s.readinessScore > 0) {
      totalReadiness += s.readinessScore;
      readinessCount++;
    }
    if (s.primaryDomain) {
      domainCounts[s.primaryDomain] = (domainCounts[s.primaryDomain] || 0) + 1;
    }
  }

  const totalStudents = filtered.length;
  const domainDistribution = Object.entries(domainCounts).map(([name, count]) => ({
    name,
    count,
    percentage: totalStudents ? Math.round((count / totalStudents) * 100) : 0,
  }));

  return {
    totalStudents,
    careerDnaCompletedCount,
    skillVerifiedCount,
    verifiedCount: skillVerifiedCount,
    verifiedPercentage: totalStudents ? Math.round((skillVerifiedCount / totalStudents) * 100) : 0,
    avgDomainConfidence: careerDnaCompletedCount ? Math.round(totalDomainConfidence / careerDnaCompletedCount) : 0,
    avgReadiness: readinessCount ? Math.round(totalReadiness / readinessCount) : 0,
    domainDistribution,
    students: filtered,
  };
}
