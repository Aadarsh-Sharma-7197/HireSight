import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY);

export async function fetchCompaniesForDomain(domain) {
  const model = genAI.getGenerativeModel(
    { model: "gemini-2.5-flash" },
    { apiVersion: "v1beta" }
  );

  const prompt = `
You are an expert on Indian campus placements and the Indian tech hiring market.

Search for and provide a comprehensive, up-to-date list of companies that actively hire from Indian engineering colleges for the domain: "${domain}"

Include:
- Product companies (Indian startups, MNCs)
- Service/IT companies (TCS, Infosys, Wipro etc.)
- Consulting firms
- Niche startups in this domain

For EACH company provide:
- Company name
- Company type (Product / Service / Consulting / Startup / R&D)
- Tier (Tier 1 / Tier 2 / Tier 3) based on pay and brand
- Typical roles offered to freshers in this domain
- Average CTC range for freshers (in LPA)
- Hiring mode (Mass Campus / Selective Campus / Top Colleges / Off-Campus)
- One short note about their hiring or company (or empty string)

Return ONLY valid JSON with no markdown, no preamble:
{
  "domain": "${domain}",
  "searchedAt": "<current date in YYYY-MM-DD format>",
  "totalCompanies": <number>,
  "companies": [
    {
      "name": "Company Name",
      "type": "Product|Service|Consulting|Startup|R&D",
      "tier": "Tier 1|Tier 2|Tier 3",
      "roles": ["Role 1", "Role 2"],
      "avgCtc": "X–Y LPA",
      "hiringMode": "Mass Campus|Selective Campus|Top Colleges|Off-Campus",
      "notes": "short note or empty string"
    }
  ],
  "marketInsight": "2-3 sentence insight about the current hiring trends for this domain in India"
}

Aim for 20-30 companies. Sort by tier (Tier 1 first), then by brand recognition.
`;

  const result = await model.generateContent({
    contents: [{ role: "user", parts: [{ text: prompt }] }],
    tools: [{ googleSearch: {} }],
  });

  const raw = result.response.text();
  const cleaned = raw.replace(/```json\n?/g, "").replace(/```\n?/g, "").trim();

  const parsed = JSON.parse(cleaned);
  return parsed;
}