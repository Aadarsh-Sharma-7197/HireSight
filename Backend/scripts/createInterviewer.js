import mongoose from "mongoose";
import bcrypt from "bcrypt";
import dotenv from "dotenv";
import { User } from "../models/user.model.js";
import dbConnection from "../config/dbConnection.js";

dotenv.config();

const createInterviewer = async () => {
  try {
    // Connect to database
    await dbConnection();

    const interviewerData = {
      name: process.argv[2] || "Test Interviewer",
      email: process.argv[3] || "interviewer@hiresight.com",
      password: process.argv[4] || "interviewer123",
      role: "interviewer",
      college: "HireSight",
      branch: "Engineering",
      year: 1,
      semester: 1,
      bio: "Experienced technical interviewer specializing in software engineering assessments.",
      skills: [
        "JavaScript",
        "React",
        "Node.js",
        "System Design",
        "Interviewing",
      ],
    };

    // Check if user already exists
    const existingUser = await User.findOne({ email: interviewerData.email });
    if (existingUser) {
      console.log(`User with email ${interviewerData.email} already exists.`);
      console.log("Updating role to interviewer...");
      existingUser.role = "interviewer";
      await existingUser.save();
      console.log("✅ User updated successfully!");
      console.log("\nInterviewer Credentials:");
      console.log(`Email: ${interviewerData.email}`);
      console.log(`Password: ${interviewerData.password}`);
      process.exit(0);
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(interviewerData.password, salt);

    // Create interviewer
    const interviewer = await User.create({
      ...interviewerData,
      password: hashedPassword,
    });

    console.log("✅ Interviewer created successfully!");
    console.log("\nInterviewer Details:");
    console.log(`Name: ${interviewer.name}`);
    console.log(`Email: ${interviewer.email}`);
    console.log(`Password: ${interviewerData.password}`);
    console.log(`Role: ${interviewer.role}`);
    console.log(`ID: ${interviewer._id}`);

    process.exit(0);
  } catch (error) {
    console.error("❌ Error creating interviewer:", error.message);
    process.exit(1);
  }
};

createInterviewer();
