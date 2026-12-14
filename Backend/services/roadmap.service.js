import { Roadmap } from "../models/roadmap.model.js";
import { calculateReadiness } from "./readinessEngine.service.js";
import { retrieveKnowledge } from "./ai/retrieval.service.js";

/**
 * Generates or updates a personalized adaptive roadmap, preserving all completed tasks.
 */
export async function getOrBuildRoadmap(userId, { targetRole = null, regenerate = false } = {}) {
  const readiness = await calculateReadiness(userId, targetRole);
  const existing = await Roadmap.findOne({ userId });

  if (existing && !regenerate && (!targetRole || existing.targetRole === readiness.targetRole)) {
    return { roadmap: existing, readiness };
  }

  // Preserve completed task IDs from any existing roadmap
  const completedTaskIds = new Set();
  for (const m of existing?.milestones || []) {
    for (const t of m.tasks || []) {
      if (t.completed) completedTaskIds.add(t.id);
    }
  }

  // Optionally retrieve curated learning resources via RAG
  let resourceHint = "";
  try {
    const rag = await retrieveKnowledge({
      query: `${readiness.targetRole} learning resources ${readiness.missingSkills.join(" ")}`,
      sourceTypes: ["learning_resource", "role_requirement"],
      topK: 3,
      maxContextChars: 1500,
    });
    if (rag.chunks.length > 0) {
      resourceHint = rag.chunks[0].chunkText.slice(0, 140);
    }
  } catch {
    // Non-fatal
  }

  const milestones = [
    {
      id: "ms-foundations",
      title: `Core ${readiness.targetRole} Foundations`,
      objective: "Close core technical skill gaps with hands-on practice.",
      requiredSkills: readiness.missingSkills.slice(0, 3),
      estimatedHours: 18,
      order: 1,
      tasks: [
        {
          id: "task-dna",
          title: "Review Career DNA domain report & target track",
          completed: completedTaskIds.has("task-dna") || !readiness.missingEvidence.some((e) => e.includes("Career DNA")),
          resourceTitle: "Career DNA Report",
          resourceUrl: "/dashboard/career-dna/report",
        },
        {
          id: "task-missing-skills",
          title:
            readiness.missingSkills.length > 0
              ? `Practice missing core skills: ${readiness.missingSkills.slice(0, 3).join(", ")}`
              : `Deepen ${readiness.targetRole} architecture patterns`,
          completed: completedTaskIds.has("task-missing-skills"),
          resourceTitle: resourceHint ? "Curriculum & Resource Match" : "Skill Profile",
          resourceUrl: "/dashboard/curriculum",
        },
      ],
    },
    {
      id: "ms-proof",
      title: "Portfolio & Coding Evidence",
      objective: "Demonstrate practical problem-solving and repository depth.",
      requiredSkills: ["Git", "Data Structures & Algorithms"],
      estimatedHours: 20,
      order: 2,
      tasks: [
        {
          id: "task-github",
          title: "Link GitHub & maintain documented production projects",
          completed: completedTaskIds.has("task-github") || !readiness.missingEvidence.some((e) => e.includes("GitHub")),
          resourceTitle: "Profile Sync",
          resourceUrl: "/dashboard/profile",
        },
        {
          id: "task-leetcode",
          title: "Link LeetCode & solve structured DSA sets",
          completed: completedTaskIds.has("task-leetcode") || !readiness.missingEvidence.some((e) => e.includes("LeetCode")),
          resourceTitle: "Profile Sync",
          resourceUrl: "/dashboard/profile",
        },
      ],
    },
    {
      id: "ms-verification",
      title: "Human Skill Verification & Mock Interviews",
      objective: "Earn verified badges and practice live technical communication.",
      requiredSkills: readiness.matchedSkills.slice(0, 3),
      estimatedHours: 12,
      order: 3,
      tasks: [
        {
          id: "task-ai-mock",
          title: "Complete an AI Mock Interview session",
          completed: completedTaskIds.has("task-ai-mock"),
          resourceTitle: "AI Interview Coach",
          resourceUrl: "/dashboard/mock-interview",
        },
        {
          id: "task-verify",
          title: `Book and pass a live Skill Verification for ${readiness.targetRole}`,
          completed: completedTaskIds.has("task-verify") || !readiness.missingEvidence.some((e) => e.includes("badge")),
          resourceTitle: "Skill Verification",
          resourceUrl: "/dashboard/skill-verification",
        },
      ],
    },
  ].map((m) => {
    const doneCount = m.tasks.filter((t) => t.completed).length;
    return {
      ...m,
      status: doneCount === m.tasks.length ? "completed" : doneCount > 0 ? "in_progress" : "pending",
    };
  });

  const roadmap = await Roadmap.findOneAndUpdate(
    { userId },
    {
      $set: {
        targetRole: readiness.targetRole,
        milestones,
        nextBestActions: readiness.recommendedActions.slice(0, 3),
        version: (existing?.version || 0) + 1,
      },
    },
    { upsert: true, new: true },
  );

  return { roadmap, readiness };
}

export async function toggleRoadmapTask(userId, taskId, completed) {
  const roadmap = await Roadmap.findOne({ userId });
  if (!roadmap) throw new Error("Roadmap not found");

  let found = false;
  for (const m of roadmap.milestones) {
    for (const t of m.tasks) {
      if (t.id === taskId) {
        t.completed = Boolean(completed);
        t.completedAt = t.completed ? new Date() : null;
        found = true;
      }
    }
    const done = m.tasks.filter((t) => t.completed).length;
    m.status = done === m.tasks.length ? "completed" : done > 0 ? "in_progress" : "pending";
  }

  if (!found) throw new Error("Task not found");
  await roadmap.save();
  return roadmap;
}
