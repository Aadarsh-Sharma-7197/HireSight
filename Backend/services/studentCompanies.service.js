/**
 * Student Companies Service
 * Provides comprehensive company recommendations for students based on their Career DNA domain.
 * Combines live hiring data with curated top companies database.
 */

// ---------------------------------------------------------------------------
// Curated Top Companies Database
// ---------------------------------------------------------------------------
import axios from 'axios';

// Curated list removed per user request. We use dynamic data instead.


// ---------------------------------------------------------------------------
// Live Job Data Integration
// ---------------------------------------------------------------------------

const ADZUNA_APP_ID = process.env.ADZUNA_APP_ID;
const ADZUNA_APP_KEY = process.env.ADZUNA_APP_KEY;
const JOBS_API_COUNTRY = "in";

const DOMAIN_QUERY_MAP = {
  "Full-Stack Development": "Full Stack Developer",
  "Frontend Development": "Frontend Developer React",
  "Backend Development": "Backend Developer",
  "Data Science & Analytics": "Data Scientist",
  "Machine Learning / AI": "Machine Learning Engineer",
  "DevOps & Cloud Engineering": "DevOps Engineer",
  "Mobile App Development": "Mobile App Developer",
  "UI/UX Design": "UI UX Designer",
  "Cybersecurity": "Cybersecurity Analyst",
  "Product Management": "Product Manager",
};

async function fetchAdzunaJobs(domain) {
  if (!ADZUNA_APP_ID || !ADZUNA_APP_KEY) {
    throw new Error("ADZUNA_APP_ID and ADZUNA_APP_KEY are not configured.");
  }

  const titleQuery = DOMAIN_QUERY_MAP[domain] ?? domain;
  const params = new URLSearchParams({
    app_id: ADZUNA_APP_ID.trim(),
    app_key: ADZUNA_APP_KEY.trim(),
    results_per_page: "20",
    what: titleQuery,
    where: "India",
    sort_by: "date"
  });

  const url = `https://api.adzuna.com/v1/api/jobs/${JOBS_API_COUNTRY}/search/1?${params.toString()}`;
  
  try {
    const response = await axios.get(url);
    const data = response.data;
    return Array.isArray(data.results) ? data.results : [];
  } catch (error) {
    if (error.response) {
      throw new Error(`Adzuna returned HTTP ${error.response.status}: ${JSON.stringify(error.response.data)}`);
    } else {
      throw new Error(`Network or setup error with Adzuna API: ${error.message}`);
    }
  }
}

async function fetchRemotiveJobs(domain) {
  const titleQuery = DOMAIN_QUERY_MAP[domain] ?? domain;
  const params = new URLSearchParams({ search: titleQuery, limit: "20" });
  const url = `https://remotive.com/api/remote-jobs?${params.toString()}`;
  
  try {
    const response = await axios.get(url);
    const data = response.data;
    return Array.isArray(data.jobs) ? data.jobs : [];
  } catch (error) {
    if (error.response) {
      throw new Error(`Remotive returned HTTP ${error.response.status}: ${JSON.stringify(error.response.data)}`);
    } else {
      throw new Error(`Network error with Remotive API: ${error.message}`);
    }
  }
}

async function fetchLiveJobData(domain) {
  try {
    if (ADZUNA_APP_ID && ADZUNA_APP_KEY) {
      return await fetchAdzunaJobs(domain);
    }

    console.warn("[fetchLiveJobData] ADZUNA keys missing; falling back to free Remotive API");
    return await fetchRemotiveJobs(domain);
  } catch (err) {
    console.error("[fetchLiveJobData] Error:", err.message);

    try {
      console.warn("[fetchLiveJobData] Falling back to free Remotive API");
      return await fetchRemotiveJobs(domain);
    } catch (fallbackError) {
      console.error("[fetchLiveJobData] Remotive fallback failed:", fallbackError.message);
    }

    return [];
  }
}

async function fetchExpectedSalary(domain) {
  const rapidApiKey = process.env.RAPIDAPI_KEY;
  if (!rapidApiKey) {
    return "Not specified";
  }

  const titleQuery = DOMAIN_QUERY_MAP[domain] ?? domain;
  
  const options = {
    method: 'GET',
    url: 'https://jobs-api14.p.rapidapi.com/v2/salary/range',
    timeout: 8000,
    params: {
      query: titleQuery,
      countryCode: 'in' // Target India
    },
    headers: {
      'x-rapidapi-key': rapidApiKey,
      'x-rapidapi-host': 'jobs-api14.p.rapidapi.com',
      'Content-Type': 'application/json'
    }
  };

  try {
    const response = await axios.request(options);
    const data = response.data;
    
    // Format expected starting salary (min to mean/median range)
    if (data && data.yearlySalary) {
      const min = Math.round(data.yearlySalary.min);
      const max = Math.round(data.yearlySalary.max);
      const currency = data.currency || 'INR'; // Fallback if no currency
      
      // If INR, usually data might be in different format, but assuming direct return
      // Let's format nicely.
      return `${currency} ${min.toLocaleString()} - ${max.toLocaleString()}`;
    }
    return "Not specified";
  } catch (error) {
    console.warn("[fetchExpectedSalary] Failed:", error.message);
    return "Not specified";
  }
}

// ---------------------------------------------------------------------------
// Helper Functions
// ---------------------------------------------------------------------------

/** Get company name from job object */
function getCompany(job) {
  return (
    job.company?.display_name ??
    job.company ??
    job.organization ??
    job.employer ??
    job.companyName ??
    job.company_name ??
    "Unknown Company"
  );
}

/** Format salary information */
function formatSalary(job) {
  if (typeof job.salary === "string" && job.salary.trim()) {
    return job.salary.trim();
  }

  const range = job.salaryRange ?? job.compensation ?? job.salary ?? job;
  const min = job.salary_min ?? job.minimum ?? (typeof range === "object" ? range.min ?? range.minimum : null);
  const max = job.salary_max ?? job.maximum ?? (typeof range === "object" ? range.max ?? range.maximum : null);
  const currency = job.salary_currency ?? job.currency ?? (typeof range === "object" ? range.currency : "USD");

  if (min && max) {
    return `${currency} ${Number(min).toLocaleString()}–${Number(max).toLocaleString()}`;
  }
  if (min) {
    return `${currency} ${Number(min).toLocaleString()}+`;
  }
  if (max) {
    return `Up to ${currency} ${Number(max).toLocaleString()}`;
  }

  return "Not specified";
}

/** Derive company type from job description */
function deriveType(job) {
  const text = `${getCompany(job)} ${job.description ?? job.summary ?? job.title ?? ""}`.toLowerCase();
  if (text.includes("startup") || text.includes("seed") || text.includes("series a") || text.includes("series b")) return "Startup";
  if (text.includes("consulting") || text.includes("consultancy")) return "Consulting";
  if (text.includes("research") || text.includes("r&d") || text.includes("laboratory")) return "R&D";
  if (text.includes("product")) return "Product";
  return "Service";
}

/** Get hiring mode from employment type */
function deriveHiringMode(job) {
  const t = (
    job.contract_type ??
    job.job_type ??
    job.employmentType ??
    job.type ??
    ""
  ).toString().toLowerCase();

  if (t.includes("intern")) return "Internship";
  if (t.includes("contract")) return "Contract";
  if (t.includes("part")) return "Part-time";
  return "Full-time";
}

/** Build notes from job data */
function buildNotes(job) {
  const raw = job.description ?? job.summary ?? job.job_description ?? job.job_description_text ?? "";
  if (typeof raw === "string" && raw.trim()) {
    return raw.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  }

  const details = [];
  if (job.title) details.push(job.title);
  if (job.location) details.push(job.location);
  if (job.candidate_required_location) details.push(job.candidate_required_location);
  if (job.company?.display_name) details.push(job.company.display_name);

  if (details.length > 0) {
    return details.join(" · ");
  }

  return "Live job listing. Open the details modal to view the original posting.";
}

/** Get job posting URL */
function getJobUrl(job) {
  return (
    job.redirect_url ??
    job.url ??
    job.applyUrl ??
    job.link ??
    job.jobLink ??
    ""
  );
}

/** Get publisher/source */
function getPublisher(job) {
  return (
    job.source ??
    job.publisher ??
    job.jobProvider ??
    job.company?.display_name ??
    job.company ??
    "Live Listing"
  );
}

/** Get location */
function buildLocation(job) {
  return (
    job.location?.display_name ??
    job.location ??
    job.area ??
    job.city ??
    job.candidate_required_location ??
    "Remote"
  );
}

// ---------------------------------------------------------------------------
// Main Export Functions
// ---------------------------------------------------------------------------

// Curated companies have been removed. This function just returns empty.
function getTopCompaniesForDomain(domain) {
  return [];
}

/** Convert live job data to company format */
function convertJobsToCompanies(jobs) {
  // Deduplicate by company + title
  const seen = new Set();
  const unique = jobs.filter((job) => {
    const key = `${getCompany(job)}|${job.title ?? job.jobTitle ?? ""}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });

  return unique.map((job) => ({
    name: getCompany(job),
    type: deriveType(job),
    roles: [job.title ?? job.jobTitle ?? job.name ?? "Not specified"],
    avgCtc: formatSalary(job),
    expectedSalary: formatSalary(job),
    hiringMode: deriveHiringMode(job),
    notes: buildNotes(job),
    hiringPostUrl: getJobUrl(job),
    postedBy: getPublisher(job),
    postedAgo: "Recently", // Simplified for student view
    location: buildLocation(job),
    isCurated: false, // Live hiring companies
  }));
}

/** Fetch comprehensive company recommendations for students */
export async function fetchStudentCompanies(domain) {
  try {
    // Get live job data
    const jobs = await fetchLiveJobData(domain);
    const liveCompanies = convertJobsToCompanies(jobs);

    // Fetch expected base salary from RapidAPI jobs-api14
    const domainExpectedSalary = await fetchExpectedSalary(domain);

    // Apply the expected salary
    const enrichedCompanies = liveCompanies.map((c) => ({
      ...c,
      expectedSalary: c.expectedSalary === "Not specified" || !c.expectedSalary 
        ? domainExpectedSalary 
        : c.expectedSalary
    }));

    // All are currently hiring since we no longer use curated DB.
    const currentlyHiring = enrichedCompanies;

    // Enhanced market insight
    const insight = currentlyHiring.length > 0
      ? `Found ${currentlyHiring.length} companies currently hiring in ${domain}. ` +
        `Total: ${enrichedCompanies.length} relevant opportunities for your career path.`
      : `No live job postings found currently hiring in ${domain}. Please check back later.`;

    return {
      domain,
      searchedAt: new Date().toISOString(),
      totalCompanies: enrichedCompanies.length,
      currentlyHiring: currentlyHiring.length,
      topCompanies: 0,
      companies: enrichedCompanies,
      marketInsight: insight,
      source: "Live Job Data",
    };

  } catch (error) {
    console.error("[fetchStudentCompanies] Error:", error.message);
    
    return {
      domain,
      searchedAt: new Date().toISOString(),
      totalCompanies: 0,
      currentlyHiring: 0,
      topCompanies: 0,
      companies: [],
      marketInsight: `Live job data unavailable for ${domain}. Please try again later.`,
      source: "Live Data Unavailable",
      error: error.message,
    };
  }
}

/** Get available domains for student companies */
export function getAvailableDomains() {
  return Object.keys(DOMAIN_QUERY_MAP);
}