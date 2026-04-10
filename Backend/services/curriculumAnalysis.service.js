import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { PromptTemplate } from "@langchain/core/prompts";
import { RunnableSequence } from "@langchain/core/runnables";
import { StringOutputParser } from "@langchain/core/output_parsers";

const model = new ChatGoogleGenerativeAI({
  model: "gemini-3-flash-preview",
  temperature: 0.4,
  apiKey: process.env.GOOGLE_API_KEY,
});

const outputParser = new StringOutputParser();

const analysisPrompt = PromptTemplate.fromTemplate(`
You are an expert academic advisor and career counselor specializing in the Indian engineering/technology education system.

A student is in Year {year} of {course} ({branch}) at {university}.
Their target career domain (from Career DNA assessment) is: **{targetCareer}**

Below is their complete curriculum for Year {year}:

{syllabusText}

Your task: Analyze EVERY subject in the curriculum and tell the student exactly how relevant each subject is for their target career, which specific topics to focus on deeply, and which topics are less critical for their career path.

Return ONLY valid JSON (no markdown code blocks, no preamble) in this exact format:
{{
  "summary": "2-3 sentence overview of how this year's curriculum aligns with {targetCareer}",
  "focusSubjects": [
    {{
      "subjectName": "exact subject name",
      "subjectCode": "code if available",
      "relevanceScore": <number 1-10>,
      "priorityLevel": "<Critical|High|Medium|Low>",
      "focusTopics": ["topic1", "topic2"],
      "skipTopics": ["topic3"],
      "reason": "1-2 sentences explaining why this subject matters or doesn't for {targetCareer}"
    }}
  ],
  "generalAdvice": "2-3 sentence paragraph of overall strategic advice for this year",
  "quickWins": ["actionable tip 1", "actionable tip 2", "actionable tip 3", "actionable tip 4", "actionable tip 5"]
}}

Rules:
- Include ALL subjects in focusSubjects, even if relevance is Low
- focusTopics: topics that DIRECTLY contribute to {targetCareer} skills
- skipTopics: topics the student can skim (not skip entirely — just go lighter on)
- quickWins: concrete, actionable advice like "build a CRUD app while studying DBMS"
- Be specific to Indian placement/job market expectations
- relevanceScore 8-10 = Critical, 6-7 = High, 4-5 = Medium, 1-3 = Low
`);

export async function analyzeCurriculum({ university, course, branch, year, subjects, targetCareer }) {
  const syllabusText = subjects
    .map(
      (s, i) =>
        `Subject ${i + 1}: ${s.name}${s.code ? ` (${s.code})` : ""}\nTopics: ${s.topics.join(", ")}`
    )
    .join("\n\n");

  try {
    const chain = RunnableSequence.from([analysisPrompt, model, outputParser]);
    const result = await chain.invoke({
      university,
      course,
      branch,
      year,
      targetCareer,
      syllabusText,
    });

    const cleaned = result.replace(/```json\n?/g, "").replace(/```\n?/g, "").trim();
    return JSON.parse(cleaned);
  } catch (error) {
    console.error("Curriculum analysis error:", error.message);
    // Fallback mock response
    return buildFallback(subjects, targetCareer);
  }
}

function buildFallback(subjects, targetCareer) {
  return {
    summary: `Your Year ${subjects.length > 0 ? "current" : ""} curriculum has several subjects directly relevant to ${targetCareer}. Focus on core CS fundamentals as they form the base for any tech career. Supplement your coursework with hands-on projects.`,
    focusSubjects: subjects.map((s) => ({
      subjectName: s.name,
      subjectCode: s.code || "",
      relevanceScore: 7,
      priorityLevel: "High",
      focusTopics: s.topics.slice(0, Math.ceil(s.topics.length * 0.6)),
      skipTopics: s.topics.slice(Math.ceil(s.topics.length * 0.6)),
      reason: `${s.name} provides foundational knowledge important for ${targetCareer}.`,
    })),
    generalAdvice: `Focus on building strong fundamentals this year. For ${targetCareer}, ensure you complement theory with practical projects and competitive programming.`,
    quickWins: [
      "Build a project for your most relevant subject to showcase on your resume",
      "Solve 2-3 LeetCode problems daily using DSA concepts from class",
      "Set up a GitHub profile and push every coding assignment",
      "Join a study group or community focused on your target career",
      "Read the documentation of at least one industry-standard tool related to your career",
    ],
  };
}