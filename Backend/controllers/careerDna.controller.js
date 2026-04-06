import { CareerDna } from "../models/careerDna.model.js";
import { analyzeCareerDna } from "../services/careerDnaChain.js";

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
    console.error("Career DNA submission error:", error);
    res.status(500).json({ message: error.message || "Analysis failed." });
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

export { submitAnswers, getReport };
