import { CareerDna } from "../models/careerDna.model.js";
import { analyzeCareerDna, generateDynamicQuestions } from "../services/careerDnaChain.js";

const fallbackQuestions = [
  { id: 'fq1', category: 'Thinking Style', question: 'When faced with a complex problem, what is your first instinct?', type: 'single', options: [ { value: 'a', label: 'Break it into smaller parts' }, { value: 'b', label: 'Look at the big picture' }, { value: 'c', label: 'Research how others have solved it' }, { value: 'd', label: 'Jump in and experiment' } ]},
  { id: 'fq2', category: 'Thinking Style', question: 'How do you prefer to organize information?', type: 'single', options: [ { value: 'a', label: 'Spreadsheets and lists' }, { value: 'b', label: 'Mind maps and diagrams' }, { value: 'c', label: 'Written notes' }, { value: 'd', label: 'I keep it in my head' } ]},
  { id: 'fq3', category: 'Work Environment', question: 'What type of team setup do you perform best in?', type: 'single', options: [ { value: 'a', label: 'Working independently' }, { value: 'b', label: 'Small team (2-4 people)' }, { value: 'c', label: 'Large structured team' }, { value: 'd', label: 'Flexible / Cross-functional' } ]},
  { id: 'fq4', category: 'Problem Solving', question: 'How comfortable are you with ambiguous, open-ended problems?', type: 'scale', scaleLabels: { 1: 'Very uncomfortable', 5: 'Thrive in ambiguity' }},
  { id: 'fq5', category: 'Subject Interest', question: 'Which of these subjects excited you the most?', type: 'single', options: [ { value: 'a', label: 'Data Structures' }, { value: 'b', label: 'UI/UX Design' }, { value: 'c', label: 'Operating Systems' }, { value: 'd', label: 'Databases' } ]},
  { id: 'fq6', category: 'Problem Preference', question: 'What kind of problems energize you?', type: 'single', options: [ { value: 'a', label: 'Logic puzzles' }, { value: 'b', label: 'Creative design' }, { value: 'c', label: 'Business real-world issues' }, { value: 'd', label: 'Infrastructure optimization' } ]},
  { id: 'fq7', category: 'Subject Interest', question: 'How interested are you in visual product creation?', type: 'scale', scaleLabels: { 1: 'Not at all', 5: 'Extremely interested' }},
  { id: 'fq8', category: 'Career Focus', question: 'When working, which part do you naturally gravitate toward?', type: 'single', options: [ { value: 'a', label: 'Frontend visuals' }, { value: 'b', label: 'Backend APIs' }, { value: 'c', label: 'Data analysis' }, { value: 'd', label: 'DevOps / Deployment' } ]},
  { id: 'fq9', category: 'System Architecture', question: 'How do you approach database performance optimization?', type: 'single', options: [ { value: 'a', label: 'Add indexes to slow queries' }, { value: 'b', label: 'Implement caching layers like Redis' }, { value: 'c', label: 'Restructure the data models entirely' }, { value: 'd', label: 'Scale the hardware vertically' } ]},
  { id: 'fq10', category: 'Team Dynamics', question: 'How do you prefer to receive feedback?', type: 'scale', scaleLabels: { 1: 'In private only', 5: 'Open public code review' }},
];

const getQuestions = async (req, res) => {
  try {
    const questions = await generateDynamicQuestions();
    res.status(200).json({ questions });
  } catch (error) {
    console.error("Falling back to static questions:", error);
    res.status(200).json({ questions: fallbackQuestions });
  }
};

const submitAnswers = async (req, res) => {
  try {
    const { answers } = req.body;
    const userId = req.user._id;
    if (!answers || !Array.isArray(answers) || answers.length === 0) {
      return res.status(400).json({ message: "Answers are required." });
    }

    let careerDna = await CareerDna.findOne({ userId });
    if (careerDna) {
      careerDna.answers = answers; careerDna.status = "pending"; careerDna.report = {}; await careerDna.save();
    } else {
      careerDna = await CareerDna.create({ userId, answers, status: "pending" });
    }

    const report = await analyzeCareerDna(answers);
    careerDna.report = report; careerDna.status = "completed"; await careerDna.save();

    res.status(200).json({ message: "Career DNA analysis complete.", report });
  } catch (error) {
    console.error("====== CRITICAL CAREER DNA SUBMISSION ERROR ======");
    console.error(error);
    res.status(500).json({ message: error.message || "Analysis failed due to backend error." });
  }
};

const getReport = async (req, res) => {
  try {
    const careerDna = await CareerDna.findOne({ userId: req.user._id }).sort({ createdAt: -1 });
    if (!careerDna) return res.status(404).json({ message: "No Career DNA report found." });
    if (careerDna.status === "pending") return res.status(202).json({ message: "Analysis in progress.", status: "pending" });
    res.status(200).json({ report: careerDna.report, answeredAt: careerDna.createdAt, status: careerDna.status });
  } catch (error) { res.status(500).json({ message: error.message }); }
};

export { getQuestions, submitAnswers, getReport };
