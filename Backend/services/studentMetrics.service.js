import { User } from "../models/user.model.js";

/**
 * Extracts username from various platform URL formats
 */
function extractUsername(url, platform) {
  if (!url) return null;
  try {
    const cleanUrl = url.replace(/\/$/, ""); // remove trailing slash
    const parts = cleanUrl.split("/");
    
    if (platform === "github" || platform === "leetcode") {
      // Handles github.com/username or leetcode.com/username
      return parts[parts.length - 1];
    }
    return null;
  } catch {
    return null;
  }
}

/**
 * Fetch GitHub metrics
 */
async function fetchGithubMetrics(username) {
  try {
    const res = await fetch(`https://api.github.com/users/${username}`);
    if (!res.ok) return { githubRepos: 0 };
    const data = await res.json();
    return { githubRepos: data.public_repos || 0 };
  } catch (err) {
    console.error(`GitHub fetch error for ${username}:`, err);
    return { githubRepos: 0 };
  }
}

/**
 * Fetch LeetCode metrics using GraphQL
 */
async function fetchLeetCodeMetrics(username) {
  const query = `
    query getUserProfile($username: String!) {
      matchedUser(username: $username) {
        submitStats: submitStatsGlobal {
          acSubmissionNum {
            difficulty
            count
          }
        }
      }
    }
  `;

  try {
    const res = await fetch("https://leetcode.com/graphql/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        query,
        variables: { username }
      })
    });
    
    const { data } = await res.json();
    const stats = data?.matchedUser?.submitStats?.acSubmissionNum;
    if (!stats) return { leetcodeSolved: 0 };
    
    // Total is usually the first element or we can sum them
    const total = stats.find(s => s.difficulty === "All")?.count || 0;
    return { leetcodeSolved: total };
  } catch (err) {
    console.error(`LeetCode fetch error for ${username}:`, err);
    return { leetcodeSolved: 0 };
  }
}

/**
 * Syncs metrics for a single student
 */
export async function syncStudentMetrics(userId) {
  const user = await User.findById(userId);
  if (!user || user.role !== "student") return null;

  const { github, leetcode, linkedin } = user.socialLinks || {};
  const metrics = { ...user.metrics };

  if (github) {
    const ghUser = extractUsername(github, "github");
    if (ghUser) {
      const stats = await fetchGithubMetrics(ghUser);
      metrics.githubRepos = stats.githubRepos;
    }
  }

  if (leetcode) {
    const lcUser = extractUsername(leetcode, "leetcode");
    if (lcUser) {
      const stats = await fetchLeetCodeMetrics(lcUser);
      metrics.leetcodeSolved = stats.leetcodeSolved;
    }
  }

  // LinkedIn placeholder logic: 500+ if link exists, else 0
  if (linkedin) {
    metrics.linkedinConnections = 500;
  } else {
    metrics.linkedinConnections = 0;
  }

  user.metrics = metrics;
  await user.save();
  return metrics;
}

/**
 * Sync metrics for an entire batch of students
 */
export async function syncBatchMetrics() {
  const students = await User.find({ role: "student" }).select("_id socialLinks");
  console.log(`Starting batch sync for ${students.length} students...`);
  
  const results = {
    total: students.length,
    synced: 0,
    failed: 0
  };

  // Run in chunks to avoid hitting rate limits too hard
  for (const student of students) {
    try {
      await syncStudentMetrics(student._id);
      results.synced++;
    } catch (err) {
      console.error(`Failed to sync student ${student._id}:`, err);
      results.failed++;
    }
  }

  return results;
}
