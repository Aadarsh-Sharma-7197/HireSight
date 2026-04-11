import mongoose from "mongoose";
import dotenv from "dotenv";
import bcrypt from "bcrypt";
import { User } from "../models/user.model.js";
import dbConnection from "../config/dbConnection.js";

dotenv.config();

const createrecruiter = async () => {
  try {
    await dbConnection();

    const recruiterEmail = "recruiter@its.edu.in";
    const recruiterPassword = "recruiter@12345";

    const existingrecruiter = await User.findOne({ email: recruiterEmail });

    if (existingrecruiter) {
      console.log("recruiter user already exists.");
      process.exit(0);
    }

    const hashedPassword = await bcrypt.hash(recruiterPassword, 16);

    await User.create({
      name: "System recruiter",
      email: recruiterEmail,
      password: hashedPassword,
      role: "recruiter",
    });

    console.log("recruiter user created successfully!");
    console.log("Email: " + recruiterEmail);
    console.log("Password: " + recruiterPassword);
    process.exit(0);
  } catch (error) {
    console.error("Error creating recruiter user:", error.message);
    process.exit(1);
  }
};

createrecruiter();
