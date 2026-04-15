/**
 * Fetches live LinkedIn, Bing Jobs and Xing job listings from the Jobs API (jobs-api14).
 * The user is already subscribed to this API on RapidAPI.
 *
 * RapidAPI host: jobs-api14.p.rapidapi.com
 * Endpoint:      GET /v2/list    — job search
 * Endpoint:      GET /v2/salary/range — salary range lookup (used as supplement)
 * Docs:          https://rapidapi.com/Pat92/api/jobs-api14
 */

// ---------------------------------------------------------------------------
// Domain → job search query mapping
// ---------------------------------------------------------------------------
const DOMAIN_QUERY_MAP = {
  "Full-Stack Development":       "Full Stack Developer",
  "Frontend Development":         "Frontend Developer React",
  "Backend Development":          "Backend Developer Node Python",
  "Data Science & Analytics":     "Data Scientist Analytics",
  "Machine Learning / AI":        "Machine Learning Engineer",
  "DevOps & Cloud Engineering":   "DevOps Cloud Engineer AWS",
  "Mobile App Development":       "Mobile App Developer Android iOS",
  "UI/UX Design":                 "UI UX Designer Figma",
  "Cybersecurity":                "Cybersecurity Analyst Engineer",
  "Product Management":           "Product Manager",
};

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

/** Format a salary object or range string into a human-readable string. */
function formatSalary(job) {
  // jobs-api14 returns salary info in different fields depending on provider
  const s = job.salary ?? job.salaryRange ?? job.compensation ?? null;
  if (typeof s === "string" && s.trim()) return s.trim();
  if (typeof s === "object" && s !== null) {
    const min = s.min ?? s.minimum ?? null;
    const max = s.max ?? s.maximum ?? null;
    const currency = s.currency ?? "USD";
    if (min && max) return `${currency} ${Number(min).toLocaleString()}–${Number(max).toLocaleString()}`;
    if (min)        return `${currency} ${Number(min).toLocaleString()}+`;
    if (max)        return `Up to ${currency} ${Number(max).toLocaleString()}`;
  }
  return "Not specified";
}

/** Get the company name from a job object. */
function getCompany(job) {
  return job.company ?? job.organization ?? job.employer ?? job.companyName ?? "Unknown Company";
}

/** Derive company type from job description and company name. */
function deriveType(job) {
  const text = `${getCompany(job)} ${job.description ?? job.summary ?? ""}`.toLowerCase();
  if (text.includes("startup") || text.includes("seed") || text.includes("series a") || text.includes("series b")) return "Startup";
  if (text.includes("consulting") || text.includes("consultancy")) return "Consulting";
  if (text.includes("research") || text.includes("r&d") || text.includes("laboratory")) return "R&D";
  if (text.includes("product")) return "Product";
  return "Service";
}

/** Derive hiring mode from employment type field. */
function deriveHiringMode(job) {
  const t = (job.employmentType ?? job.jobType ?? job.type ?? "").toLowerCase();
  if (t.includes("intern"))    return "Internship";
  if (t.includes("contract"))  return "Contract";
  if (t.includes("part"))      return "Part-time";
  return "Full-time";
}

/** Get the best apply URL from the job object. */
function getJobUrl(job) {
  return job.linkedinUrl ?? job.jobProviders?.[0]?.url ?? job.applyUrl ?? job.url ?? job.link ?? "";
}

/** Get the publisher (source platform) from the job object. */
function getPublisher(job) {
  return job.jobProviders?.[0]?.jobProvider ?? job.source ?? job.publisher ?? "LinkedIn";
}

/** Build a clean description snippet. */
function buildNotes(job) {
  const raw = job.description ?? job.summary ?? "";
  if (typeof raw === "string" && raw.trim()) {
    return raw.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim().slice(0, 220) + "…";
  }

  const details = [];
  if (job.title) details.push(job.title);
  if (job.location) details.push(job.location);
  if (job.postedAgo) details.push(`Posted ${job.postedAgo}`);
  if (job.postedTimeAgo) details.push(`Posted ${job.postedTimeAgo}`);
  if (job.linkedinCompanyName) details.push(`LinkedIn: ${job.linkedinCompanyName}`);

  if (details.length > 0) {
    return details.join(" · ");
  }

  return "Live LinkedIn job listing. Click to view the original posting.";
}

/** Format posted datetime to a human-readable relative string. */
function postedAgo(job) {
  const raw = job.datePosted ?? job.postedAt ?? job.publishedAt ?? "";
  if (!raw) return "";
  try {
    const posted   = new Date(raw);
    const diffDays = Math.floor((Date.now() - posted.getTime()) / 86_400_000);
    if (diffDays === 0) return "Today";
    if (diffDays === 1) return "1 day ago";
    return `${diffDays} days ago`;
  } catch {
    return "";
  }
}

/** Build a location string from job location fields. */
function buildLocation(job) {
  return job.location ?? job.city ?? job.area ?? "India";
}

// ---------------------------------------------------------------------------
// Salary Range Endpoint
// ---------------------------------------------------------------------------

/** Fetch salary range for a specific job query and country. */
export async function fetchSalaryRange(query, countryCode = "in") {
  const rapidApiKey = process.env.RAPIDAPI_KEY;
  if (!rapidApiKey) {
    throw new Error("RAPIDAPI_KEY is not configured on the server.");
  }

  const params = new URLSearchParams({
    query,
    countryCode,
  });

  const url = `https://jobs-api14.p.rapidapi.com/v2/salary/range?${params.toString()}`;

  try {
    const response = await fetch(url, {
      method: "GET",
      headers: {
        "x-rapidapi-host": "jobs-api14.p.rapidapi.com",
        "x-rapidapi-key": rapidApiKey,
        "Content-Type": "application/json",
      },
    });

    if (!response.ok) {
      const errText = await response.text();
      console.error(`[jobs-api14/salary] HTTP ${response.status}:`, errText.slice(0, 300));
      throw new Error(`jobs-api14 returned HTTP ${response.status}`);
    }

    const data = await response.json();
    console.log(`[jobs-api14/salary] response for "${query}":`, data);

    return {
      query,
      countryCode,
      fetchedAt: new Date().toISOString(),
      salaryData: data,
      source: "jobs-api14 · RapidAPI",
    };
  } catch (err) {
    console.error("[jobs-api14/salary] fetch failed:", err.message);
    throw new Error("Failed to fetch salary range from jobs-api14 (RapidAPI) endpoint.");
  }
}

// ---------------------------------------------------------------------------
// Main export
// ---------------------------------------------------------------------------

export async function fetchCompaniesForDomain(domain) {
  const rapidApiKey = process.env.RAPIDAPI_KEY;
  if (!rapidApiKey) {
    throw new Error("RAPIDAPI_KEY is not configured on the server.");
  }

  const titleQuery = DOMAIN_QUERY_MAP[domain] ?? domain;

  // GET /v2/linkedin/search — search jobs on LinkedIn via RapidAPI
  const params = new URLSearchParams({
    query: titleQuery,
    location: "India",
    employmentTypes: "fulltime;parttime;intern;contractor",
    experienceLevels: "intern;entry;associate;midSenior",
    workplaceTypes: "remote;hybrid;onSite",
    datePosted: "month",
  });

  const url = `https://jobs-api14.p.rapidapi.com/v2/linkedin/search?${params.toString()}`;

  let jobs = [];
  try {
    const response = await fetch(url, {
      method:  "GET",
      headers: {
        "x-rapidapi-host":    "jobs-api14.p.rapidapi.com",
        "x-rapidapi-key":     rapidApiKey,
        "Content-Type":       "application/json",
      },
    });

    if (!response.ok) {
      const errText = await response.text();
      console.error(`[jobs-api14] HTTP ${response.status}:`, errText.slice(0, 300));
      throw new Error(`jobs-api14 returned HTTP ${response.status}`);
    }

    const data = await response.json();
    console.log(`[jobs-api14] raw response keys:`, Object.keys(data));

    // The API may return { jobs: [...] } or { data: [...] } or just an array
    jobs = Array.isArray(data)
      ? data
      : (data?.jobs ?? data?.data ?? data?.results ?? data?.items ?? []);

    console.log(`[jobs-api14] jobs received for "${domain}":`, jobs.length);
  } catch (err) {
    console.error("[jobs-api14] fetch failed:", err.message);
    throw new Error("Failed to reach jobs-api14 (RapidAPI) endpoint.");
  }

  // Deduplicate by company + title
  const seen   = new Set();
  const unique = jobs.filter((job) => {
    const key = `${getCompany(job)}|${job.title ?? job.jobTitle ?? ""}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });

  // Map each job to the card shape the frontend expects
  const companies = unique.map((job) => ({
    name:          getCompany(job),
    type:          deriveType(job),
    roles:         [job.title ?? job.jobTitle ?? "Not specified"],
    avgCtc:        formatSalary(job),
    hiringMode:    deriveHiringMode(job),
    notes:         buildNotes(job),
    hiringPostUrl: getJobUrl(job),
    postedBy:      getPublisher(job),
    postedAgo:     postedAgo(job),
    location:      buildLocation(job),
  }));

  const topCompanies = [...new Set(companies.map((c) => c.name))].slice(0, 5);
  const marketInsight = companies.length > 0
    ? `Found ${jobs.length} active job listing${jobs.length !== 1 ? "s" : ""} for "${domain}" in India. ` +
      `Showing ${companies.length} unique roles. Top hiring: ${topCompanies.join(", ")}.`
    : `No active job listings found for "${domain}" in India at this time.`;

  return {
    domain,
    searchedAt:     new Date().toISOString(),
    totalCompanies: companies.length,
    companies,
    marketInsight,
    source: "jobs-api14 · RapidAPI · LinkedIn / Bing Jobs",
  };
}