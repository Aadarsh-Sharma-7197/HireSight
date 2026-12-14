import dotenv from "dotenv";
import bcrypt from "bcrypt";
import { v4 as uuidv4 } from "uuid";
import dbConnection from "../config/dbConnection.js";
import { User } from "../models/user.model.js";
import { CareerDna } from "../models/careerDna.model.js";
import { CurriculumInsight } from "../models/curriculumInsight.model.js";
import {
  SkillVerificationRequest,
  VerificationBadge,
  StudentBadge,
} from "../models/skillVerification.model.js";
import { CompanyFeedback } from "../models/companyFeedback.model.js";
import { GapReport } from "../models/gapReport.model.js";
import { TpoReport } from "../models/tpoReport.model.js";
import { TrainingIntervention } from "../models/trainingIntervention.model.js";
import { JobApplication } from "../models/jobApplication.model.js";
import { ActivityLog } from "../models/activityLog.model.js";
import { ReadinessSnapshot } from "../models/readinessSnapshot.model.js";
import { calculateReadiness } from "../services/readinessEngine.service.js";
import { getOrBuildRoadmap } from "../services/roadmap.service.js";
import { getBatchStatsData } from "../services/tpoBatchAnalytics.service.js";

dotenv.config();

export const DEMO_INSTITUTION = "ITS Engineering College (Demo)";
const DEMO_PASSWORD = process.env.DEMO_SEED_PASSWORD || "Demo@12345";

const DOMAINS = [
  "Full-Stack Development",
  "Frontend Development",
  "Backend Development",
  "Machine Learning / AI",
  "Data Science & Analytics",
  "DevOps & Cloud Engineering",
  "Cybersecurity",
  "Mobile App Development",
];

const BRANCHES = ["CSE", "IT", "ECE", "AI & DS"];

const FICTIONAL_COMPANIES = [
  "Apex Cloud Labs",
  "NovaPay Systems",
  "DataPulse AI",
  "Kinetix FinTech",
  "Veridian Tech",
  "Cobalt Commerce",
  "Stratos DevTools",
  "Aether Security",
  "Lumina Analytics",
  "Helix Robotics",
  "Orbit HealthTech",
  "Quanta Systems",
  "Vanguard Grid",
  "Prism SaaS",
  "Solstice Mobility",
  "VectorEdge",
  "Meridian Data",
  "Zenith Logistics",
];

async function upsertDemoUser({ name, email, role, branch = "CSE", year = 3, semester = 6, skills = [], socialLinks = {}, metrics = {} }) {
  let user = await User.findOne({ email });
  if (user) {
    user.isDemo = true;
    user.college = DEMO_INSTITUTION;
    user.role = role;
    user.branch = branch;
    user.year = year;
    user.semester = semester;
    if (skills.length) user.skills = skills;
    if (Object.keys(socialLinks).length) user.socialLinks = socialLinks;
    if (Object.keys(metrics).length) user.metrics = { ...user.metrics, ...metrics, linkedinConnections: null };
    await user.save();
    return user;
  }

  const password = await bcrypt.hash(DEMO_PASSWORD, 10);
  return User.create({
    name,
    email,
    password,
    role,
    isDemo: true,
    college: DEMO_INSTITUTION,
    branch,
    year,
    semester,
    skills,
    socialLinks,
    metrics: { githubRepos: 0, leetcodeSolved: 0, linkedinConnections: null, ...metrics },
  });
}

async function ensureBadge(name, category = "technical") {
  let badge = await VerificationBadge.findOne({ name });
  if (!badge) {
    badge = await VerificationBadge.create({
      name,
      description: `Verified proficiency in ${name}`,
      category,
      isActive: true,
    });
  }
  return badge;
}

export async function runDemoSeed() {
  await dbConnection();
  console.log("Seeding HireSight Demo Workspace...");

  // 1. Core Demo Role Accounts
  const demoTpo = await upsertDemoUser({
    name: "Dr. Kavita Rao (Demo TPO)",
    email: "demo.tpo@demo.hiresight.in",
    role: "placement_officer",
    branch: "Placement Cell",
  });
  const demoInterviewer = await upsertDemoUser({
    name: "Rohan Deshmukh (Demo Interviewer)",
    email: "demo.interviewer@demo.hiresight.in",
    role: "interviewer",
    branch: "Engineering",
    skills: ["JavaScript", "React", "Node.js", "System Design", "Python"],
  });
  const demoRecruiter = await upsertDemoUser({
    name: "Apex Cloud Labs (Demo Recruiter)",
    email: "demo.recruiter@demo.hiresight.in",
    role: "recruiter",
    branch: "Talent Acquisition",
  });
  await upsertDemoUser({
    name: "System Admin (Demo)",
    email: "demo.admin@demo.hiresight.in",
    role: "admin",
    branch: "Administration",
  });

  // 2. Three Detailed Showcase Student Profiles
  const profileA = await upsertDemoUser({
    name: "Aarav Mehta (Demo Full-Stack)",
    email: "demo.student@demo.hiresight.in",
    role: "student",
    branch: "CSE",
    year: 3,
    semester: 6,
    skills: ["JavaScript", "React", "Node.js", "MongoDB", "Express.js", "Git"],
    socialLinks: { github: "aarav-mehta-demo", leetcode: "aarav_demo", linkedin: "aarav-mehta-demo" },
    metrics: { githubRepos: 14, leetcodeSolved: 245, linkedinConnections: null },
  });

  const profileB = await upsertDemoUser({
    name: "Ishita Verma (Demo AI/ML)",
    email: "demo.aiml@demo.hiresight.in",
    role: "student",
    branch: "AI & DS",
    year: 3,
    semester: 6,
    skills: ["Python", "Machine Learning", "SQL", "Data Structures & Algorithms"],
    socialLinks: { github: "ishita-aiml-demo", leetcode: "ishita_ml", linkedin: "" },
    metrics: { githubRepos: 11, leetcodeSolved: 180, linkedinConnections: null },
  });

  const profileC = await upsertDemoUser({
    name: "Kabir Joshi (Demo Beginner)",
    email: "demo.beginner@demo.hiresight.in",
    role: "student",
    branch: "CSE",
    year: 2,
    semester: 4,
    skills: ["HTML/CSS", "JavaScript"],
    socialLinks: { github: "", leetcode: "", linkedin: "" },
    metrics: { githubRepos: 0, leetcodeSolved: 0, linkedinConnections: null },
  });

  // 3. Populate Showcase Career DNA & Curriculum Insights
  const showcaseConfigs = [
    {
      user: profileA,
      domain: "Full-Stack Development",
      confidence: 92,
      secondary: ["Backend Development", "Frontend Development"],
      strengths: ["API Architecture", "Component Design", "Database Modeling"],
      gaps: ["Docker", "Redis", "AWS"],
    },
    {
      user: profileB,
      domain: "Machine Learning / AI",
      confidence: 89,
      secondary: ["Data Science & Analytics", "Backend Development"],
      strengths: ["Feature Engineering", "Model Evaluation", "Python"],
      gaps: ["Model Deployment", "MLOps", "RAG"],
    },
    {
      user: profileC,
      domain: "Frontend Development",
      confidence: 74,
      secondary: ["UI/UX Design", "Full-Stack Development"],
      strengths: ["Visual Thinking", "Curiosity", "Structured Learning"],
      gaps: ["React", "TypeScript", "Git"],
    },
  ];

  for (const cfg of showcaseConfigs) {
    const existingDna = await CareerDna.findOne({ userId: cfg.user._id, status: "completed" });
    if (!existingDna) {
      await CareerDna.create({
        userId: cfg.user._id,
        status: "completed",
        answers: [{ questionId: "demo-q1", category: "Thinking Style", question: "Preferred problem approach", type: "single", answer: "Systematic breakdown" }],
        report: {
          domainFit: { primaryDomain: cfg.domain, confidence: cfg.confidence, secondaryDomains: cfg.secondary },
          thinkingStyle: "Analytical and hands-on builder focused on end-to-end systems.",
          cultureFit: "Collaborative product engineering teams with strong mentorship.",
          potentialRoles: [cfg.domain, cfg.secondary[0]],
          marketOutlook: "Strong entry-level hiring demand for verified builders.",
          strengths: cfg.strengths,
          reasoning: `Based on your responses, ${cfg.domain} aligns with your problem-solving strengths. Priority growth areas: ${cfg.gaps.join(", ")}.`,
          roadmap: [
            { timeframe: "Months 1-2", title: `Close gaps in ${cfg.gaps.join(", ")}`, description: "Build targeted mini-projects and practice fundamentals." },
            { timeframe: "Months 3-4", title: "Human Skill Verification", description: "Complete live mentor verification to earn trusted badges." },
          ],
        },
      });
    }

    if (cfg.user._id.toString() !== profileC._id.toString()) {
      await CurriculumInsight.findOneAndUpdate(
        { userId: cfg.user._id },
        {
          $setOnInsert: {
            userId: cfg.user._id,
            targetCareer: cfg.domain,
            syllabusHash: `demo-syllabus-${cfg.user.email}`,
            status: "completed",
            analysis: {
              summary: `Curriculum aligned for ${cfg.domain}. Core DBMS, OS, and Web subjects map strongly; ${cfg.gaps.join(", ")} require supplemental projects.`,
              focusSubjects: [
                {
                  subjectName: "Database Management Systems",
                  subjectCode: "KCS501",
                  relevanceScore: 9,
                  priorityLevel: "Critical",
                  focusTopics: ["Indexing & Query Optimization", "Transactions", "Schema Normalization"],
                  skipTopics: [],
                  reason: "Directly addresses recurring backend interview gaps.",
                },
                {
                  subjectName: "Web Technology & Distributed Systems",
                  subjectCode: "KCS602",
                  relevanceScore: 8,
                  priorityLevel: "High",
                  focusTopics: ["REST APIs", "Caching Strategies", "Containerization"],
                  skipTopics: ["Legacy CGI scripts (study for exams only)"],
                  reason: "Core foundation for full-stack and cloud readiness.",
                },
              ],
              generalAdvice: "Complete all mandatory semester exams while dedicating 6 hrs/week to practical deployment projects.",
              quickWins: [`Build a containerized project using ${cfg.gaps[0]}`, "Review SQL indexing patterns"],
            },
          },
        },
        { upsert: true },
      );
    }
  }

  // 4. Badges & Verifications for Showcase Profiles
  const backendBadge = await ensureBadge("Backend Developer", "technical");
  const pythonBadge = await ensureBadge("ML/AI Engineer", "technical");

  const existingReqA = await SkillVerificationRequest.findOne({ studentId: profileA._id, isDemo: true });
  if (!existingReqA) {
    const reqA = await SkillVerificationRequest.create({
      studentId: profileA._id,
      interviewerId: demoInterviewer._id,
      skills: ["Node.js", "MongoDB", "Express.js"],
      domain: "Backend Development",
      technology: "Node.js",
      status: "completed",
      isDemo: true,
      roomId: `demo-room-${uuidv4()}`,
      scheduledDate: new Date(Date.now() - 5 * 86400000),
      scheduledTime: "11:00 AM",
      result: {
        passed: true,
        badges: [{ name: "Backend Developer", level: "advanced" }],
        feedback: "Strong REST API design and Mongoose modeling. Recommended deeper practice in Redis caching and Docker.",
        strengths: ["Clean Express architecture", "Async error handling"],
        areasToImprove: ["Redis caching", "Docker multi-stage builds"],
        metrics: { technical: 4, communication: 4, problemSolving: 4, readiness: 4 },
        score: 88,
        completedAt: new Date(Date.now() - 4 * 86400000),
      },
    });
    await StudentBadge.findOneAndUpdate(
      { studentId: profileA._id, badgeId: backendBadge._id },
      { $setOnInsert: { studentId: profileA._id, badgeId: backendBadge._id, level: "advanced", issuedBy: demoInterviewer._id, requestId: reqA._id, isValid: true } },
      { upsert: true },
    );
  }

  const existingReqB = await SkillVerificationRequest.findOne({ studentId: profileB._id, isDemo: true });
  if (!existingReqB) {
    const reqBComp = await SkillVerificationRequest.create({
      studentId: profileB._id,
      interviewerId: demoInterviewer._id,
      skills: ["Python", "Machine Learning"],
      domain: "Machine Learning / AI",
      technology: "Python",
      status: "completed",
      isDemo: true,
      roomId: `demo-room-${uuidv4()}`,
      result: {
        passed: true,
        badges: [{ name: "ML/AI Engineer", level: "intermediate" }],
        feedback: "Solid Python and model evaluation fundamentals. Focus next on MLOps and RAG pipelines.",
        strengths: ["Python data pipelines", "Scikit-learn evaluation"],
        areasToImprove: ["Model serving", "RAG retrieval evaluation"],
        metrics: { technical: 4, communication: 4, problemSolving: 4, readiness: 4 },
        score: 82,
        completedAt: new Date(Date.now() - 3 * 86400000),
      },
    });
    await StudentBadge.findOneAndUpdate(
      { studentId: profileB._id, badgeId: pythonBadge._id },
      { $setOnInsert: { studentId: profileB._id, badgeId: pythonBadge._id, level: "intermediate", issuedBy: demoInterviewer._id, requestId: reqBComp._id, isValid: true } },
      { upsert: true },
    );

    // Scheduled upcoming verification for Profile B
    await SkillVerificationRequest.create({
      studentId: profileB._id,
      interviewerId: demoInterviewer._id,
      skills: ["Python", "RAG", "LangChain"],
      domain: "Machine Learning / AI",
      technology: "LangChain",
      status: "scheduled",
      isDemo: true,
      roomId: `demo-room-${uuidv4()}`,
      scheduledDate: new Date(Date.now() + 2 * 86400000),
      scheduledTime: "03:00 PM",
      notes: "Follow-up verification for RAG and deployment readiness.",
    });
  }

  // 5. Additional 57 Synthetic Cohort Students (Total = 60 Demo Students)
  for (let i = 1; i <= 57; i++) {
    const branch = BRANCHES[i % BRANCHES.length];
    const year = (i % 3) + 2; // Years 2, 3, 4
    const domain = DOMAINS[i % DOMAINS.length];
    const email = `demo.cohort.${i}@demo.hiresight.in`;
    const stu = await upsertDemoUser({
      name: `Demo Student ${String(i).padStart(2, "0")}`,
      email,
      role: "student",
      branch,
      year,
      semester: year * 2,
      skills: i % 2 === 0 ? ["JavaScript", "React", "Git"] : ["Python", "SQL", "Git"],
      socialLinks: i % 3 === 0 ? { github: `demo-dev-${i}`, leetcode: `demo_lc_${i}`, linkedin: "" } : {},
      metrics: i % 3 === 0 ? { githubRepos: 4 + (i % 12), leetcodeSolved: 60 + (i % 200), linkedinConnections: null } : {},
    });

    if (i <= 45) {
      const hasDna = await CareerDna.findOne({ userId: stu._id });
      if (!hasDna) {
        await CareerDna.create({
          userId: stu._id,
          status: "completed",
          answers: [],
          report: {
            domainFit: { primaryDomain: domain, confidence: 70 + (i % 25), secondaryDomains: [DOMAINS[(i + 1) % DOMAINS.length]] },
            thinkingStyle: "Structured problem solver",
            strengths: ["Teamwork", "Analytical Thinking"],
            roadmap: [{ timeframe: "Months 1-2", title: "Core Practice", description: "Strengthen domain fundamentals." }],
          },
        });
      }
    }
  }

  // 6. Seed 36 Historical Recruiter Feedbacks across 18 Fictional Companies
  const existingFbCount = await CompanyFeedback.countDocuments({ isDemo: true });
  if (existingFbCount < 36) {
    for (let i = existingFbCount; i < 36; i++) {
      const companyName = FICTIONAL_COMPANIES[i % FICTIONAL_COMPANIES.length];
      const isCloudOrDbGap = i % 3 === 0;
      await CompanyFeedback.create({
        companyId: demoRecruiter._id,
        companyName,
        isDemo: true,
        batchYear: i % 2 === 0 ? "2026" : "2025",
        visitDate: new Date(Date.now() - (i + 1) * 3 * 86400000),
        ratings: {
          technical: isCloudOrDbGap ? 3 : 4,
          communication: 4,
          problemSolving: isCloudOrDbGap ? 3 : 4,
          attitude: 5,
        },
        comments: isCloudOrDbGap
          ? "Strong frontend fundamentals, but candidates struggled with Docker deployment, Redis caching, and SQL query optimization."
          : "Solid foundational coding and collaborative attitude; more system design practice recommended.",
      });
    }
  }

  // 7. Seed Interviewer Queue (Pending, Accepted, Scheduled, Completed Pass & Fail)
  const existingVerCount = await SkillVerificationRequest.countDocuments({ isDemo: true });
  if (existingVerCount < 22) {
    const demoStudents = await User.find({ isDemo: true, role: "student" }).limit(22).lean();
    const statuses = ["pending", "pending", "accepted", "scheduled", "completed", "completed"];
    for (let idx = existingVerCount; idx < 22 && idx < demoStudents.length; idx++) {
      const st = statuses[idx % statuses.length];
      const passed = idx % 4 !== 0;
      await SkillVerificationRequest.create({
        studentId: demoStudents[idx]._id,
        interviewerId: st === "pending" ? null : demoInterviewer._id,
        domain: DOMAINS[idx % DOMAINS.length],
        skills: ["JavaScript", "SQL", "Git"],
        status: st,
        isDemo: true,
        roomId: st === "pending" ? null : `demo-room-${uuidv4()}`,
        scheduledDate: st === "scheduled" ? new Date(Date.now() + (idx + 1) * 86400000) : null,
        scheduledTime: st === "scheduled" ? "02:30 PM" : "",
        result:
          st === "completed"
            ? {
                passed,
                score: passed ? 84 : 58,
                feedback: passed
                  ? "Demonstrated clear problem decomposition."
                  : "Needs stronger database indexing and edge-case handling; recommended follow-up.",
                metrics: { technical: passed ? 4 : 2, communication: 4, problemSolving: passed ? 4 : 3, readiness: passed ? 4 : 2 },
                completedAt: new Date(Date.now() - idx * 86400000),
              }
            : undefined,
      });
    }
  }

  // 8. Seed Training Interventions (4 programs)
  const existingIntCount = await TrainingIntervention.countDocuments({ isDemo: true });
  if (existingIntCount === 0) {
    await TrainingIntervention.insertMany([
      {
        tpoId: demoTpo._id,
        institution: DEMO_INSTITUTION,
        isDemo: true,
        title: "Cloud & Docker Deployment Bootcamp",
        targetBatch: "2026",
        targetSkills: ["Docker", "AWS", "CI/CD"],
        objective: "Close cloud deployment gaps identified in visiting recruiter feedback.",
        status: "active",
        preAssessmentAvg: 48,
        postAssessmentAvg: 74,
        outcomesSummary: "26-point average readiness lift across 28 participating students.",
      },
      {
        tpoId: demoTpo._id,
        institution: DEMO_INSTITUTION,
        isDemo: true,
        title: "Backend Database & Redis Clinic",
        targetBatch: "2026",
        targetSkills: ["SQL", "MongoDB", "Redis"],
        objective: "Remediate recurring database indexing and caching weaknesses in backend interviews.",
        status: "completed",
        preAssessmentAvg: 52,
        postAssessmentAvg: 81,
        outcomesSummary: "Completed with 81% post-assessment average.",
      },
      {
        tpoId: demoTpo._id,
        institution: DEMO_INSTITUTION,
        isDemo: true,
        title: "DSA & Problem-Solving Sprint",
        targetBatch: "2026",
        targetSkills: ["Data Structures & Algorithms"],
        objective: "Improve timed coding round pass rates.",
        status: "completed",
        preAssessmentAvg: 55,
        postAssessmentAvg: 79,
      },
      {
        tpoId: demoTpo._id,
        institution: DEMO_INSTITUTION,
        isDemo: true,
        title: "Applied RAG & MLOps Workshop",
        targetBatch: "2026",
        targetSkills: ["Python", "RAG", "MLOps"],
        objective: "Prepare AI/ML cohort for production LLM engineering roles.",
        status: "planned",
        preAssessmentAvg: 60,
      },
    ]);
  }

  // 9. Seed Job Applications & Readiness History for Showcase Profiles
  const existingAppCount = await JobApplication.countDocuments({ userId: profileA._id });
  if (existingAppCount === 0) {
    await JobApplication.insertMany([
      { userId: profileA._id, company: "NovaPay Systems", roleTitle: "SDE-1 Full-Stack", domain: "Full-Stack Development", status: "interview", source: "Demo Showcase", appliedAt: new Date(Date.now() - 6 * 86400000), notes: "Cleared OA; technical round scheduled." },
      { userId: profileA._id, company: "Apex Cloud Labs", roleTitle: "Backend Intern", domain: "Backend Development", status: "assessment", source: "Demo Showcase", appliedAt: new Date(Date.now() - 3 * 86400000) },
      { userId: profileA._id, company: "Cobalt Commerce", roleTitle: "Frontend Engineer", domain: "Frontend Development", status: "applied", source: "Demo Showcase", appliedAt: new Date(Date.now() - 2 * 86400000) },
      { userId: profileA._id, company: "Stratos DevTools", roleTitle: "Full-Stack Developer", domain: "Full-Stack Development", status: "saved", source: "Demo Showcase" },
    ]);
  }

  // Historical readiness progression for Profile A
  const snapCountA = await ReadinessSnapshot.countDocuments({ userId: profileA._id });
  if (snapCountA === 0) {
    await ReadinessSnapshot.create({
      userId: profileA._id,
      targetRole: "Full-Stack Development",
      algorithmVersion: "2.0.0",
      overallScore: 54,
      dimensions: { technicalAlignment: 63, verifiedSkills: 0, projectEvidence: 75, problemSolving: 50, interviewPerformance: 0 },
      evidenceCoverage: 60,
      matchedSkills: ["JavaScript", "React", "Node.js", "MongoDB"],
      missingSkills: ["Docker", "Redis", "AWS"],
      missingEvidence: ["No human-verified skill badges earned yet"],
      explanation: "Initial baseline before backend verification badge.",
      calculatedAt: new Date(Date.now() - 14 * 86400000),
    });
  }

  // Compute live readiness & roadmaps using actual platform engines
  await calculateReadiness(profileA._id);
  await calculateReadiness(profileB._id);
  await calculateReadiness(profileC._id);
  await getOrBuildRoadmap(profileA._id, { regenerate: true });
  await getOrBuildRoadmap(profileB._id, { regenerate: true });
  await getOrBuildRoadmap(profileC._id, { regenerate: true });

  // 10. Activity logs for Profile A
  const actCountA = await ActivityLog.countDocuments({ userId: profileA._id });
  if (actCountA === 0) {
    await ActivityLog.insertMany([
      { userId: profileA._id, activityType: "career_dna_completed", title: "Completed Career DNA", description: "Matched Full-Stack Development (92% fit)" },
      { userId: profileA._id, activityType: "curriculum_analyzed", title: "Analyzed University Syllabus", description: "Identified Docker, Redis, and AWS gaps" },
      { userId: profileA._id, activityType: "social_link_added", title: "Connected GitHub & LeetCode", description: "Synced 14 repos and 245 solved problems" },
    ]);
  }

  // 11. Seed TPO Gap Report & Pitch Reports
  const existingGap = await GapReport.findOne({ isDemo: true });
  if (!existingGap) {
    await GapReport.create({
      tpoId: demoTpo._id,
      isDemo: true,
      feedbackCount: 36,
      analysis: {
        summary: "Across 36 demo recruiter feedback submissions, frontend and communication scores are strong (4.0+), while cloud deployment (Docker/AWS) and database optimization average 3.0.",
        dimensionScores: { technical: 3.7, communication: 4.0, problemSolving: 3.7, attitude: 5.0 },
        marketComparison: "Industry roles increasingly expect containerization, caching, and SQL tuning alongside React/Node fundamentals.",
        topGaps: [
          { gap: "Docker & Cloud Deployment", recommendation: "Run hands-on containerization labs via Cloud & Docker Bootcamp." },
          { gap: "Database Indexing & Redis Caching", recommendation: "Assign query optimization clinics for backend tracks." },
        ],
      },
    });
  }

  const existingPitch = await TpoReport.findOne({ isDemo: true });
  if (!existingPitch) {
    const demoBatchStats = await getBatchStatsData({ isDemo: true });
    await TpoReport.create({
      tpoId: demoTpo._id,
      isDemo: true,
      title: "ITS Engineering College 2026 Placement Showcase (Demo)",
      batchYear: "2026",
      shareToken: "demo-apex-2026-showcase",
      narrative: {
        overview: `Our demo cohort of ${demoBatchStats.totalStudents} engineering students combines Career DNA profiling with human-verified skill badges.`,
        domainStrengths: "Strong representation in Full-Stack Development, AI/ML, and Frontend Engineering.",
        readinessInsight: "Active training interventions in Cloud/Docker and Database Design have lifted post-assessment averages by 26+ points.",
        callToAction: "Explore our verified student dossiers and schedule campus technical interviews.",
      },
      batchStats: demoBatchStats,
    });
  }

  console.log("Demo Workspace seed complete!");
}

if (import.meta.url === `file://${process.argv[1].replace(/\\/g, "/")}` || process.argv[1]?.endsWith("seedDemo.js")) {
  runDemoSeed()
    .then(() => process.exit(0))
    .catch((err) => {
      console.error("Demo seed failed:", err);
      process.exit(1);
    });
}
