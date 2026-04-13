import mongoose from "mongoose";
import bcrypt from "bcrypt";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      minlength: [3, "Name must be at least 3 characters"],
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
      match: [
        /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
        "Please fill a valid email address",
      ],
    },
    password: {
      type: String,
      required: [true, "Password is required"],
      minlength: [8, "Password must be at least 8 characters"],
    },
    role: {
      type: String,
      enum: [
        "user",
        "admin",
        "student",
        "placement_officer",
        "recruiter",
        "interviewer",
      ],
      default: "user",
    },
    socialLinks: {
      github: { type: String, default: "" },
      linkedin: { type: String, default: "" },
      leetcode: { type: String, default: "" },
    },
    college: { type: String, default: "" },
    branch: { type: String, default: "" },
    year: { type: Number, default: 1, min: 1, max: 4 },
    semester: { type: Number, default: 1, min: 1, max: 8 },
    phone: { type: String, default: "" },
    bio: { type: String, default: "" },
    skills: [{ type: String }],
    metrics: {
      githubRepos: { type: Number, default: 0 },
      leetcodeSolved: { type: Number, default: 0 },
      linkedinConnections: { type: Number, default: 0 },
    },
  },
  {
    timestamps: true,
  },
);

// REMOVED pre-save hook as per user request to move hashing to controller

// Compare password
userSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

export const User = mongoose.model("User", userSchema);
