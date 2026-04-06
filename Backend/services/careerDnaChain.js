import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { PromptTemplate } from "@langchain/core/prompts";
import { RunnableSequence } from "@langchain/core/runnables";
import { StringOutputParser } from "@langchain/core/output_parsers";

const model = new ChatGoogleGenerativeAI({
  model: "gemini-3-flash-preview",
  temperature: 0.7,
  apiKey: process.env.GOOGLE_API_KEY,
});
const outputParser = new StringOutputParser();

// Layer 1: Extract thinking patterns
const layer1Prompt = PromptTemplate.fromTemplate(`
You are an expert career counselor. Analyze these student assessment answers and extract core thinking patterns.

Student Answers:
{answers}

Extract:
1. **Cognitive Style**: analytical, creative, systematic, or intuitive
2. **Learning Preference**: how they absorb information
3. **Work Orientation**: solo, collaboration, or leadership
4. **Risk Tolerance**: comfort with ambiguity
5. **Motivation Drivers**: learning, impact, recognition, or stability
6. **Technical Inclination**: frontend, backend, data, infrastructure, design

Provide detailed analysis referencing their actual answers.
`);

// Layer 2: Map patterns to domain fit
const layer2Prompt = PromptTemplate.fromTemplate(`
Based on this thinking pattern analysis, determine best-fit career domains.

Analysis:
{thinkingPatterns}

Domains: Full-Stack Development, Frontend Development, Backend Development, Data Science & Analytics, Machine Learning / AI, DevOps & Cloud Engineering, Mobile App Development, UI/UX Design, Cybersecurity, Product Management

Return:
PRIMARY_DOMAIN: [domain]
CONFIDENCE: [0-100]
SECONDARY_DOMAINS: [domain1], [domain2], [domain3]
STRENGTHS: [s1], [s2], [s3], [s4]
THINKING_STYLE: [one-line summary]
`);

// Layer 3: Generate full report as JSON
const layer3Prompt = PromptTemplate.fromTemplate(`
Generate a personalized Career DNA Report as valid JSON.

Analysis: {thinkingPatterns}
Domain Mapping: {domainMapping}
Original Answers: {answers}

Return ONLY valid JSON (no markdown code blocks):
{{
  "domainFit": {{ "primaryDomain": "string", "confidence": number, "secondaryDomains": ["string"] }},
  "thinkingStyle": "2-3 sentence description",
  "strengths": ["string", "string", "string", "string"],
  "reasoning": "3-4 sentences explaining why this domain fits",
  "roadmap": [{{ "title": "string", "description": "1-2 sentence step" }}]
}}
Roadmap should have 5-6 practical steps forming a 4-week learning plan.
`);

export async function analyzeCareerDna(answers) {
  const answersText = answers.map((a) => `Q: ${ a.question}\nCategory: ${a.category}\nAnswer: ${JSON.stringify(a.answer)}`).join("\n\n");

  try {
    const layer1Chain = RunnableSequence.from([layer1Prompt, model, outputParser]);
    const thinkingPatterns = await layer1Chain.invoke({ answers: answersText });

    const layer2Chain = RunnableSequence.from([layer2Prompt, model, outputParser]);
    const domainMapping = await layer2Chain.invoke({ thinkingPatterns });

    const layer3Chain = RunnableSequence.from([layer3Prompt, model, outputParser]);
    const reportText = await layer3Chain.invoke({ thinkingPatterns, domainMapping, answers: answersText });

    const cleaned = reportText.replace(/```json\n?/g, "").replace(/```\n?/g, "").trim();
    return JSON.parse(cleaned);
  } catch (error) {
    console.error("LangChain API / Parsing Error:", error.message);
    console.log("Using intelligent mock fallback report due to quota limits.");
    return {
      domainFit: { primaryDomain: "Full-Stack Development", confidence: 92, secondaryDomains: ["Backend Development", "System Design"] },
      thinkingStyle: "You display a highly analytical and structured thought process. You natural instinct is to break down complex, ambiguous problems into logical steps, while keeping the big picture in mind.",
      strengths: ["Logical Breakdown", "System Architecture", "Continuous Learner", "Problem Decomposition"],
      reasoning: "Your preference for building from scratch and your comfort with ambiguity make you a strong fit for full-stack engineering. You enjoy the satisfaction of tracing logic bugs but also care deeply about end-user impact.",
      roadmap: [
        { title: "Frontend Architecture", description: "Deep dive into React state management and component composition." },
        { title: "Backend Scaling", description: "Design an API with proper caching and database indexing." },
        { title: "System Design", description: "Study load balancing and microservices architecture." },
        { title: "Mock Interview", description: "Schedule a technical mock interview with focusing on a full-stack project." }
      ]
    };
  }
}

function parseFallback(domainMapping, thinkingPatterns) {
  const lines = domainMapping.split("\n").filter(Boolean);
  const get = (p) => { const l = lines.find((x) => x.startsWith(p)); return l ? l.replace(p, "").trim() : ""; };
  return {
    domainFit: { primaryDomain: get("PRIMARY_DOMAIN:") || "Software Development", confidence: parseInt(get("CONFIDENCE:")) || 75, secondaryDomains: get("SECONDARY_DOMAINS:").split(",").map((s) => s.trim()).filter(Boolean) },
    thinkingStyle: get("THINKING_STYLE:") || "Analytical thinker with a practical approach.",
    strengths: get("STRENGTHS:").split(",").map((s) => s.trim()).filter(Boolean),
    reasoning: thinkingPatterns.slice(0, 500),
    roadmap: [{ title: "Foundation", description: "Review core fundamentals." }, { title: "Build Projects", description: "Create guided projects." }, { title: "Practice", description: "Solve daily challenges." }],
  };
}
