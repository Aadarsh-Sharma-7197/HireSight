import { User } from "../models/user.model.js";

const USERNAME_RE = /^[a-zA-Z0-9._-]{1,64}$/;
const REQUEST_TIMEOUT_MS = 8000;

/**
 * Extracts and validates username from a full URL or direct handle.
 */
function extractUsername(input, platform) {
  if (!input || typeof input !== "string") return null;
  const trimmed = input.trim();
  if (!trimmed) return null;

  try {
    if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) {
      const url = new URL(trimmed);
      const host = url.hostname.toLowerCase();
      if (platform === "github" && !host.includes("github.com")) return null;
      if (platform === "leetcode" && !host.includes("leetcode.com")) return null;
      const parts = url.pathname.split("/").filter(Boolean);
      const candidate =
        platform === "leetcode" && (parts[0] === "u" || parts[0] === "profile")
          ? parts[1]
          : parts[0];
      return candidate && USERNAME_RE.test(candidate) ? candidate : null;
    }
    const cleaned = trimmed.replace(/^@/, "").replace(/^\/+|\/+$/g, "");
    return USERNAME_RE.test(cleaned) ? cleaned : null;
  } catch {
    return null;
  }
}

async function fetchWithRetry(url, options = {}, retries = 1) {
  let lastErr;
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      const res = await fetch(url, {
        ...options,
        signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
      });
      if (res.status >= 500 && attempt < retries) continue;
      return res;
    } catch (err) {
      lastErr = err;
    }
  }
  throw lastErr || new Error("Request failed");
}

/**
 * Fetches GitHub public repository count. Preserves prior metrics on failure.
 */
export async function fetchGithubMetrics(username) {
  const res = await fetchWithRetry(`https://api.github.com/users/${encodeURIComponent(username)}`, {
    headers: { "User-Agent": "HireSight-App" },
  });
  if (res.status === 404) {
    return { ok: false, error: "GitHub user not found", status: "error" };
  }
  if (res.status === 403 || res.status === 429) {
    return { ok: false, error: "GitHub rate limit reached", status: "unavailable" };
  }
  if (!res.ok) {
    return { ok: false, error: `GitHub returned HTTP ${res.status}`, status: "error" };
  }
  const data = await res.json();
  return { ok: true, githubRepos: data.public_repos ?? 0 };
}

/**
 * Fetches LeetCode total solved problem count via public GraphQL endpoint.
 */
export async function fetchLeetCodeMetrics(username) {
  const query = `
    query userProblemsSolved($username: String!) {
      matchedUser(username: $username) {
        submitStatsGlobal {
          acSubmissionNum {
            difficulty
            count
          }
        }
      }
    }
  `;

  const res = await fetchWithRetry("https://leetcode.com/graphql/", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Referer": "https://leetcode.com",
    },
    body: JSON.stringify({ query, variables: { username } }),
  });

  if (res.status === 429) {
    return { ok: false, error: "LeetCode rate limit reached", status: "unavailable" };
  }
  if (!res.ok) {
    return { ok: false, error: `LeetCode returned HTTP ${res.status}`, status: "error" };
  }

  const json = await res.json();
  const stats = json?.data?.matchedUser?.submitStatsGlobal?.acSubmissionNum;
  if (!stats) {
    return { ok: false, error: "LeetCode user not found", status: "error" };
  }

  const allEntry = stats.find((s) => s.difficulty === "All");
  const total = allEntry ? allEntry.count : 0;
  return { ok: true, leetcodeSolved: total };
}

/**
 * Syncs metrics for a single student. Preserves last successful counts when a provider fails,
 * and never fabricates LinkedIn connections.
 */
export async function syncStudentMetrics(userId) {
  const user = await User.findById(userId);
  if (!user || user.role !== "student") return null;

  const { github, leetcode, linkedin } = user.socialLinks || {};
  const metrics = {
    githubRepos: user.metrics?.githubRepos ?? 0,
    leetcodeSolved: user.metrics?.leetcodeSolved ?? 0,
    linkedinConnections: null,
  };
  const now = new Date();
  const meta = {
    github: user.metricsMeta?.github || { status: "not_linked", lastSyncedAt: null, error: null },
    leetcode: user.metricsMeta?.leetcode || { status: "not_linked", lastSyncedAt: null, error: null },
    linkedin: {
      status: linkedin ? "unavailable" : "not_linked",
      lastSyncedAt: now,
      error: linkedin ? "LinkedIn metrics require authorized OAuth integration" : null,
    },
  };

  if (github) {
    const ghUser = extractUsername(github, "github");
    if (!ghUser) {
      meta.github = { status: "error", lastSyncedAt: now, error: "Invalid GitHub username or URL" };
    } else {
      try {
        const res = await fetchGithubMetrics(ghUser);
        if (res.ok) {
          metrics.githubRepos = res.githubRepos;
          meta.github = { status: "synced", lastSyncedAt: now, error: null };
        } else {
          meta.github = { status: res.status, lastSyncedAt: now, error: res.error };
        }
      } catch (err) {
        meta.github = { status: "error", lastSyncedAt: now, error: err.message };
      }
    }
  } else {
    metrics.githubRepos = 0;
    meta.github = { status: "not_linked", lastSyncedAt: null, error: null };
  }

  if (leetcode) {
    const lcUser = extractUsername(leetcode, "leetcode");
    if (!lcUser) {
      meta.leetcode = { status: "error", lastSyncedAt: now, error: "Invalid LeetCode username or URL" };
    } else {
      try {
        const res = await fetchLeetCodeMetrics(lcUser);
        if (res.ok) {
          metrics.leetcodeSolved = res.leetcodeSolved;
          meta.leetcode = { status: "synced", lastSyncedAt: now, error: null };
        } else {
          meta.leetcode = { status: res.status, lastSyncedAt: now, error: res.error };
        }
      } catch (err) {
        meta.leetcode = { status: "error", lastSyncedAt: now, error: err.message };
      }
    }
  } else {
    metrics.leetcodeSolved = 0;
    meta.leetcode = { status: "not_linked", lastSyncedAt: null, error: null };
  }

  user.metrics = metrics;
  user.metricsMeta = meta;
  await user.save();
  return metrics;
}

/**
 * Syncs metrics for all students in the batch in bounded batches to respect rate limits.
 */
export async function syncBatchMetrics() {
  const students = await User.find({ role: "student" }).select("_id socialLinks");
  let syncedCount = 0;

  for (const s of students) {
    if (s.socialLinks?.github || s.socialLinks?.leetcode || s.socialLinks?.linkedin) {
      await syncStudentMetrics(s._id);
      syncedCount++;
    }
  }

  return { totalChecked: students.length, syncedCount };
}
