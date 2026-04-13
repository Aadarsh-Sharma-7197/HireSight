import mongoose from "mongoose";
import dotenv from "dotenv";
import bcrypt from "bcrypt";
import { User } from "../models/user.model.js";
import dbConnection from "../config/dbConnection.js";

dotenv.config();

const createTPO = async () => {
  try {
    await dbConnection();

    const tpoEmail = "tpo@its.edu.in";
    const tpoPassword = "tpo@12345";

    const existingTPO = await User.findOne({ email: tpoEmail });

    if (existingTPO) {
      console.log("Placement Officer user already exists.");
      process.exit(0);
    }

    const hashedPassword = await bcrypt.hash(tpoPassword, 10);

    await User.create({
      name: "TPO Office",
      email: tpoEmail,
      password: hashedPassword,
      role: "placement_officer",
    });

    console.log("Placement Officer user created successfully!");
    console.log("Email: " + tpoEmail);
    console.log("Password: " + tpoPassword);
    process.exit(0);
  } catch (error) {
    console.error("Error creating Placement Officer user:", error.message);
    process.exit(1);
  }
};

createTPO();
