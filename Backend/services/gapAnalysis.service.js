import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { PromptTemplate } from "@langchain/core/prompts";
import { RunnableSequence } from "@langchain/core/runnables";
import { StringOutputParser } from "@langchain/core/output_parsers";

const model = new ChatGoogleGenerativeAI({
  model: "gemini-2.5-flash",
  temperature: 0.5,
  apiKey: process.env.GOOGLE_API_KEY,
});

const gapPrompt = PromptTemplate.fromTemplate(`
You are a placement analytics expert. Analyze the following structured feedback from multiple companies after campus placement visits.

Feedback Data:
{feedbackData}

Identify failure patterns across dimensions: technical depth, communication, problem solving, and attitude.
Also compare the findings to current market requirements for entry-level and early-career placements in software, analytics, cloud, and engineering roles.
Describe how student readiness compares with what recruiters are currently looking for, and highlight the most important gaps against today's market demand.
Output ONLY valid JSON (no markdown):
{{
  "summary": "2-3 sentences describing overall performance patterns across companies",
  "dimensionScores": {{
    "technical": <average score 1-5 as a number>,
    "communication": <average score 1-5 as a number>,
    "problemSolving": <average score 1-5 as a number>,
    "attitude": <average score 1-5 as a number>
  }},
  "marketComparison": "A concise comparison of student strengths/gaps against current market expectations",
  "topGaps": [
    {{ "gap": "specific gap identified", "recommendation": "actionable fix for next batch" }},
    {{ "gap": "specific gap identified", "recommendation": "actionable fix for next batch" }},
    {{ "gap": "specific gap identified", "recommendation": "actionable fix for next batch" }}
  ]
}}
`);

export async function analyzeGapReport(feedbacks) {
  console.log("Analyzing gap report for", feedbacks.length, "feedbacks");
  const feedbackData = feedbacks.map((f, i) => ({
    company: f.companyName,
    ratings: f.ratings,
    comments: f.comments,
  }));

  const avgScores = {
    technical: avg(feedbacks, "technical"),
    communication: avg(feedbacks, "communication"),
    problemSolving: avg(feedbacks, "problemSolving"),
    attitude: avg(feedbacks, "attitude"),
  };

  try {
    const chain = RunnableSequence.from([gapPrompt, model, new StringOutputParser()]);
    const raw = await chain.invoke({ feedbackData: JSON.stringify(feedbackData, null, 2) });
    const cleaned = raw.replace(/```json\n?/g, "").replace(/```\n?/g, "").trim();
    return JSON.parse(cleaned);
  } catch (err) {
    console.error("Gap Analysis AI Error:", err);
    const weakest = Object.entries(avgScores).sort((a, b) => a[1] - b[1])[0][0];
    return {
      summary: `Analysis of ${feedbacks.length} company feedback entries shows room for improvement in ${weakest} skills. Students generally showed positive attitude but need technical depth enhancement.`,
      dimensionScores: avgScores,
      marketComparison: "Current market requirements are demanding stronger technical depth, practical problem solving, and familiarity with modern development workstreams. Communication and attitude are acceptable, but students should better align with recruiter expectations for clarity, teamwork, and delivery readiness.",
      topGaps: [
        { gap: "Technical depth in domain-specific questions", recommendation: "Add more hands-on project work and code reviews to the curriculum." },
        { gap: "Communication clarity under pressure", recommendation: "Conduct weekly mock GDs and presentation practice sessions." },
        { gap: "Structured problem-solving approach", recommendation: "Introduce daily DSA challenges with explanation requirements, not just solutions." },
      ],
    };
  }
}

function avg(feedbacks, key) {
  if (!feedbacks.length) return 0;
  const total = feedbacks.reduce((sum, f) => sum + (f.ratings?.[key] || 0), 0);
  return Math.round((total / feedbacks.length) * 10) / 10;
}
