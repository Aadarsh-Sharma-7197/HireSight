import { CareerDna } from "../models/careerDna.model.js";
import {
  analyzeCareerDna,
  generateDynamicQuestions,
} from "../services/careerDnaChain.js";
import { ActivityLog } from "../models/activityLog.model.js";

const fallbackQuestions = [
  {
    id: "fq1",
    category: "Thinking Style",
    question: "When a task feels difficult, what do you usually do first?",
    type: "single",
    options: [
      { value: "a", label: "Break it into smaller steps" },
      { value: "b", label: "Look at the full picture first" },
      { value: "c", label: "Search for examples and learn" },
      { value: "d", label: "Try different ideas quickly" },
    ],
  },
  {
    id: "fq2",
    category: "Thinking Style",
    question: "How do you like to keep your ideas organized?",
    type: "single",
    options: [
      { value: "a", label: "Lists and checkboxes" },
      { value: "b", label: "Diagrams and flow charts" },
      { value: "c", label: "Simple written notes" },
      { value: "d", label: "I usually remember mentally" },
    ],
  },
  {
    id: "fq3",
    category: "Work Environment",
    question: "Which team style suits you most?",
    type: "single",
    options: [
      { value: "a", label: "Mostly working alone" },
      { value: "b", label: "Small team (2-4 people)" },
      { value: "c", label: "Bigger structured team" },
      { value: "d", label: "Flexible mixed team" },
    ],
  },
  {
    id: "fq4",
    category: "Problem Solving",
    question: "How comfortable are you with ambiguous, open-ended problems?",
    type: "scale",
    scaleLabels: { 1: "Very uncomfortable", 5: "Thrive in ambiguity" },
  },
  {
    id: "fq5",
    category: "Subject Interest",
    question: "Which activity sounds most exciting to you?",
    type: "single",
    options: [
      { value: "a", label: "Solving logic-heavy challenges" },
      { value: "b", label: "Designing app screens and user flow" },
      { value: "c", label: "Building app features behind the scenes" },
      { value: "d", label: "Working with data and patterns" },
    ],
  },
  {
    id: "fq6",
    category: "Problem Preference",
    question: "What kind of problem gives you the most energy?",
    type: "single",
    options: [
      { value: "a", label: "Step-by-step logic problems" },
      { value: "b", label: "Creative design decisions" },
      { value: "c", label: "Real-life user needs" },
      { value: "d", label: "Making systems reliable and smooth" },
    ],
  },
  {
    id: "fq7",
    category: "Subject Interest",
    question: "How interested are you in creating visual parts of apps?",
    type: "scale",
    scaleLabels: { 1: "Not interested", 5: "Very interested" },
  },
  {
    id: "fq8",
    category: "Career Focus",
    question: "In a group project, which part would you choose first?",
    type: "single",
    options: [
      { value: "a", label: "App look and interactions" },
      { value: "b", label: "App logic and data handling" },
      { value: "c", label: "Data insights and reporting" },
      { value: "d", label: "Making deployment smooth" },
    ],
  },
  {
    id: "fq9",
    category: "System Thinking",
    question:
      "When a website feels slow, what sounds like the best first step?",
    type: "single",
    options: [
      { value: "a", label: "Find which part is slow and improve it" },
      { value: "b", label: "Store frequent results for faster loading" },
      { value: "c", label: "Simplify how information is stored" },
      { value: "d", label: "Use a stronger server" },
    ],
  },
  {
    id: "fq10",
    category: "Team Dynamics",
    question: "How do you prefer to get feedback?",
    type: "scale",
    scaleLabels: { 1: "Only one-to-one", 5: "Open group feedback is fine" },
  },
];

const getQuestions = async (req, res) => {
  try {
    // Return static questions directly
    res.status(200).json({ questions: fallbackQuestions });
  } catch (error) {
    console.error("Error returning static questions:", error);
    res
      .status(500)
      .json({ message: "Failed to fetch questions.", error: error.message });
  }
};

const submitAnswers = async (req, res) => {
  try {
    const { answers } = req.body;
    const userId = req.user._id;
    if (!answers || !Array.isArray(answers) || answers.length === 0) {
      return res.status(400).json({ message: "Answers are required." });
    }

    let careerDna = await CareerDna.findOne({ userId }).sort({ updatedAt: -1 });
    if (careerDna) {
      careerDna.answers = answers;
      careerDna.status = "pending";
      careerDna.report = {};
      await careerDna.save();
    } else {
      careerDna = await CareerDna.create({
        userId,
        answers,
        status: "pending",
      });
    }

    // Keep exactly one report document per user by removing stale duplicates.
    await CareerDna.deleteMany({ userId, _id: { $ne: careerDna._id } });

    const report = await analyzeCareerDna(answers);
    careerDna.report = report;
    careerDna.status = "completed";
    await careerDna.save();

    // Log activity
    await ActivityLog.create({
      userId,
      activityType: "career_dna_completed",
      title: "Completed Career DNA Assessment",
      description: `Primary Domain: ${report.domainFit?.primaryDomain} (${report.domainFit?.confidence}% confidence)`,
      metadata: {
        primaryDomain: report.domainFit?.primaryDomain,
        confidence: report.domainFit?.confidence,
      },
    });

    res.status(200).json({ message: "Career DNA analysis complete.", report });
  } catch (error) {
    console.error("====== CRITICAL CAREER DNA SUBMISSION ERROR ======");
    console.error(error);
    res.status(500).json({
      message: error.message || "Analysis failed due to backend error.",
    });
  }
};

const getReport = async (req, res) => {
  try {
    const userId = req.user._id;
    const reports = await CareerDna.find({ userId }).sort({ updatedAt: -1 });
    const careerDna = reports[0];

    if (reports.length > 1) {
      await CareerDna.deleteMany({ userId, _id: { $ne: careerDna._id } });
    }

    if (!careerDna)
      return res.status(404).json({ message: "No Career DNA report found." });
    if (careerDna.status === "pending")
      return res
        .status(202)
        .json({ message: "Analysis in progress.", status: "pending" });
    res.status(200).json({
      report: careerDna.report,
      answeredAt: careerDna.createdAt,
      status: careerDna.status,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export { getQuestions, submitAnswers, getReport };
