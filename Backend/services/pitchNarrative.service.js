import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { PromptTemplate } from "@langchain/core/prompts";
import { RunnableSequence } from "@langchain/core/runnables";
import { StringOutputParser } from "@langchain/core/output_parsers";

const model = new ChatGoogleGenerativeAI({
  model: "gemini-2.5-flash",
  temperature: 0.6,
  apiKey: process.env.GOOGLE_API_KEY,
});

const pitchPrompt = PromptTemplate.fromTemplate(`
You are a professional placement cell consultant. Generate a concise, credible company pitch report narrative based on the following verified batch data.

Batch Data:
{batchData}

Return ONLY valid JSON (no markdown):
{{
  "overview": "2-3 sentences summarizing the batch quality and its highlights",
  "domainStrengths": "2-3 sentences describing the strongest domains and what makes them stand out",
  "readinessInsight": "2-3 sentences on the overall placement readiness and verified skill distribution",
  "callToAction": "1-2 sentences inviting the company to visit or schedule interviews"
}}
`);

export async function generatePitchNarrative(batchStats) {
  console.log("Generating pitch narrative for batch stats");
  const batchData = JSON.stringify({
    totalStudents: batchStats.totalStudents,
    verifiedCount: batchStats.verifiedCount,
    verifiedPercentage: batchStats.verifiedPercentage,
    avgReadiness: batchStats.avgReadiness,
    topDomains: batchStats.domainDistribution?.slice(0, 5),
  }, null, 2);

  try {
    const chain = RunnableSequence.from([pitchPrompt, model, new StringOutputParser()]);
    const raw = await chain.invoke({ batchData });
    const cleaned = raw.replace(/```json\n?/g, "").replace(/```\n?/g, "").trim();
    return JSON.parse(cleaned);
  } catch (err) {
    console.error("Pitch Narrative AI Error:", err);
    return {
      overview: `Our batch of ${batchStats.totalStudents} students has demonstrated strong technical foundations, with ${batchStats.verifiedPercentage}% completing verified skill assessments.`,
      domainStrengths: `The batch shows strong representation across multiple domains, with Full-Stack Development and Data Science leading the cohort.`,
      readinessInsight: `With an average readiness score of ${batchStats.avgReadiness}%, students have been rigorously assessed through AI-powered Career DNA profiling and skill verification.`,
      callToAction: `We invite your organization to schedule campus interviews and connect with our talented, verified student pool.`,
    };
  }
}
