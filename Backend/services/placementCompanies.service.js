import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY);

export async function fetchCompaniesForDomain(domain) {
  let serpApiContext = "";

  if (process.env.SERPAPI_KEY) {
    try {
      const q = `site:linkedin.com/posts "hiring" OR "looking for" "${domain}" "India"`;
      const url = `https://serpapi.com/search.json?q=${encodeURIComponent(q)}&api_key=${process.env.SERPAPI_KEY}&num=15`;
      const response = await fetch(url);
      const data = await response.json();

      if (data.organic_results && data.organic_results.length > 0) {
        serpApiContext = "Here are REAL-TIME LinkedIn post snippets regarding hiring in this domain:\n\n";
        data.organic_results.forEach((res, i) => {
          serpApiContext += `Post ${i + 1}:\nTitle: ${res.title}\nLink: ${res.link}\nSnippet: ${res.snippet}\n\n`;
        });
      }
    } catch (error) {
      console.error("SerpApi fetch failed:", error);
    }
  }

  const model = genAI.getGenerativeModel(
    { model: "gemini-3-flash-preview" },
    { apiVersion: "v1beta" }
  );

  const tools = process.env.SERPAPI_KEY ? [] : [{ googleSearch: {} }];

  const prompt = `
You are a strict data extraction agent specialized in identifying hiring activity from LinkedIn post snippets.

I have provided you with REAL-TIME LinkedIn search snippets for the domain "${domain}" in India:
${serpApiContext ? serpApiContext : "NO SNIPPETS AVAILABLE. DO NOT OUTPUT ANY COMPANIES."}

STRICT REQUIREMENTS:
1. ONLY include companies that you can explicitly identify as hiring from the provided snippets above.
2. DO NOT use your own background knowledge or general "best guesses".
3. For every company identified, you MUST provide the "hiringPostUrl" exactly as it appears in the "Link" field of the snippet.
4. Set "notes" to a brief summary of the specific hiring claim made in that post.
5. If a company is not in the snippets, DO NOT include it.
6. If the snippets provided are empty or irrelevant, return an empty "companies" array.

Return ONLY valid JSON:
{
  "domain": "${domain}",
  "searchedAt": "${new Date().toISOString()}",
  "totalCompanies": <number of companies identified from snippets>,
  "companies": [
    {
      "name": "Company Name from snippet",
      "type": "Product|Service|Consulting|Startup|R&D",
      "tier": "Tier 1|Tier 2|Tier 3",
      "roles": ["Extracted Role 1", "Extracted Role 2"],
      "avgCtc": "Approximate range based on context or 'Not specified'",
      "hiringMode": "Mass Campus|Selective Campus|Top Colleges|Off-Campus|Direct Link",
      "notes": "Extracted note from linked post",
      "hiringPostUrl": "EXACT LINK FROM SNIPPET"
    }
  ],
  "marketInsight": "A summary of the actual hiring activity observed in these specific snippets."
}

Sort by Tier. Quality and accuracy of the mapping are more important than quantity.
`;

  const result = await model.generateContent({
    contents: [{ role: "user", parts: [{ text: prompt }] }],
    tools,
  });

  const raw = result.response.text();
  try {
    const cleaned = raw.replace(/```json\n?/g, "").replace(/```\n?/g, "").trim();
    const parsed = JSON.parse(cleaned);
    return parsed;
  } catch (parseError) {
    console.error("Failed to parse AI response as JSON:", parseError);
    console.error("Raw AI response was:", raw);
    throw new Error("Invalid AI response format.");
  }
}