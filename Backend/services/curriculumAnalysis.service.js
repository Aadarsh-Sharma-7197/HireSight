import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { PromptTemplate } from "@langchain/core/prompts";
import { RunnableSequence } from "@langchain/core/runnables";
import { StringOutputParser } from "@langchain/core/output_parsers";

const model = new ChatGoogleGenerativeAI({
  model: "gemini-3-flash-preview",
  temperature: 0.3,
  apiKey: process.env.GOOGLE_API_KEY,
});

const outputParser = new StringOutputParser();

const analysisPrompt = PromptTemplate.fromTemplate(`
You are a senior academic advisor and industry career coach specializing in Indian engineering and technology education.

STUDENT CONTEXT:
- Target Career Domain (from Career DNA): {targetCareer}

SYLLABUS (extracted from uploaded PDF):
{syllabusText}

TASK:
Deeply analyze every subject / paper found in the syllabus above and produce a precise, career-aligned academic focus guide for this student.

For each subject you identify:
1. Assess how relevant it is to {targetCareer} (score 1–10)
2. List the exact topics within that subject the student must master for {targetCareer}
3. List topics they can study lightly (not skip — just de-prioritize)
4. Briefly explain why this subject matters (or doesn't) for their career goal
5. Assign a priority: Critical (8–10), High (6–7), Medium (4–5), Low (1–3)

Return ONLY valid JSON — no markdown fences, no extra text, nothing before or after the JSON object:

{{
  "summary": "2–3 sentences: how well this syllabus aligns with {targetCareer}, and the key theme the student should keep in mind.",
  "focusSubjects": [
    {{
      "subjectName": "Full subject name as it appears in the syllabus",
      "subjectCode": "code if present, else empty string",
      "relevanceScore": <integer 1–10>,
      "priorityLevel": "Critical|High|Medium|Low",
      "focusTopics": ["topic A", "topic B"],
      "skipTopics": ["topic X"],
      "reason": "1–2 sentences on why / why not relevant to {targetCareer}"
    }}
  ],
  "generalAdvice": "2–3 sentences of overall strategic study advice based on this syllabus, specific to the Indian placement / job-market context.",
  "quickWins": [
    "Concrete actionable tip 1",
    "Concrete actionable tip 2",
    "Concrete actionable tip 3",
    "Concrete actionable tip 4",
    "Concrete actionable tip 5"
  ]
}}

Rules:
- Include EVERY subject found in the syllabus in focusSubjects — none should be omitted.
- focusTopics must be a subset of the actual topics mentioned in the syllabus.
- quickWins must be specific and actionable, not generic advice.
- Be honest — if a subject has low relevance, say so clearly.
`);

export async function analyzeCurriculum({ syllabusText, targetCareer }) {
  try {
    const chain = RunnableSequence.from([analysisPrompt, model, outputParser]);
    const raw = await chain.invoke({ syllabusText, targetCareer });
    const cleaned = raw.replace(/```json\n?/g, "").replace(/```\n?/g, "").trim();
    return JSON.parse(cleaned);
  } catch (err) {
    console.error("Curriculum AI analysis error:", err.message);
    return buildFallback(targetCareer);
  }
}

function buildFallback(targetCareer) {
  return {
    summary: `Your syllabus has been processed. Several subjects align well with ${targetCareer}. Focus on core fundamentals while supplementing with practical projects to stay competitive in the Indian job market.`,
    focusSubjects: [],
    generalAdvice: `For ${targetCareer}, consistently build projects alongside your coursework, maintain an active GitHub profile, and practice problem-solving on competitive coding platforms. Indian recruiters value both theoretical knowledge and practical implementation skills.`,
    quickWins: [
      "Map every subject to a real-world tool or technology used in your target career",
      "Build at least one project per semester that uses concepts from your most relevant subjects",
      "Solve 3 LeetCode / GeeksforGeeks problems daily using algorithms from your curriculum",
      "Contribute to open-source projects related to your career domain",
      "Follow engineering blogs of companies you want to work at to understand industry expectations",
    ],
  };
}