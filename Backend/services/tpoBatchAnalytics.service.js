import { CareerDna } from "../models/careerDna.model.js";
import { User } from "../models/user.model.js";

export async function getBatchStatsData({ branch, year, domain } = {}) {
  console.log("Fetching TPO Batch Analytics for domain:", domain || "All");
  const studentQuery = { role: "student" };
  const students = await User.find(studentQuery).select("_id name email socialLinks metrics").lean();
  const studentIds = students.map((s) => s._id);

  const careerDnaRecords = await CareerDna.find({
    userId: { $in: studentIds },
    status: "completed",
  }).lean();

  const dnaMap = {};
  for (const rec of careerDnaRecords) {
    dnaMap[rec.userId.toString()] = rec;
  }

  const domainCounts = {};
  let totalReadiness = 0;
  let verifiedCount = 0;

  const enriched = students.map((student) => {
    const dna = dnaMap[student._id.toString()];
    const primaryDomain = dna?.report?.domainFit?.primaryDomain || null;
    const confidence = dna?.report?.domainFit?.confidence || 0;
    const hasCareerDna = !!dna;

    if (hasCareerDna) verifiedCount++;
    if (primaryDomain) {
      domainCounts[primaryDomain] = (domainCounts[primaryDomain] || 0) + 1;
    }
    totalReadiness += confidence;

    return {
      _id: student._id,
      name: student.name,
      email: student.email,
      primaryDomain,
      confidence,
      hasCareerDna,
      strengths: dna?.report?.strengths || [],
      thinkingStyle: dna?.report?.thinkingStyle || null,
      socialLinks: student.socialLinks || {},
      metrics: student.metrics || { githubRepos: 0, leetcodeSolved: 0, linkedinConnections: 0 },
    };
  });

  let filtered = enriched;
  if (domain) filtered = filtered.filter((s) => s.primaryDomain === domain);

  const domainDistribution = Object.entries(domainCounts).map(([name, count]) => ({
    name,
    count,
    percentage: Math.round((count / students.length) * 100),
  }));

  return {
    totalStudents: students.length,
    verifiedCount,
    verifiedPercentage: students.length ? Math.round((verifiedCount / students.length) * 100) : 0,
    avgReadiness: verifiedCount ? Math.round(totalReadiness / verifiedCount) : 0,
    domainDistribution,
    students: filtered,
  };
}
