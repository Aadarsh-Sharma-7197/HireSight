import mongoose from "mongoose";
import dotenv from "dotenv";
import { Curriculum } from "../models/curriculum.model.js";
import { VerificationBadge } from "../models/skillVerification.model.js";
import { curriculumSeedData } from "../data/curriculumSeed.js";

dotenv.config();

// Domain badges configuration
const DOMAIN_BADGES = [
  {
    name: "Full-Stack Developer",
    description:
      "Verified proficiency in full-stack web development including frontend, backend, and database technologies",
    category: "Engineering",
    icon: "layers",
    color: "#7c3aed",
  },
  {
    name: "Frontend Developer",
    description:
      "Verified expertise in building responsive and interactive user interfaces with modern frameworks",
    category: "Engineering",
    icon: "monitor",
    color: "#2563eb",
  },
  {
    name: "Backend Developer",
    description:
      "Verified skills in server-side development, APIs, and database management",
    category: "Engineering",
    icon: "server",
    color: "#6366f1",
  },
  {
    name: "Data Scientist",
    description:
      "Verified capability in data analysis, visualization, and statistical modeling",
    category: "Data",
    icon: "bar-chart",
    color: "#d97706",
  },
  {
    name: "ML/AI Engineer",
    description:
      "Verified expertise in machine learning algorithms, model training, and AI applications",
    category: "Data",
    icon: "brain",
    color: "#db2777",
  },
  {
    name: "DevOps Engineer",
    description:
      "Verified skills in cloud infrastructure, CI/CD pipelines, and infrastructure automation",
    category: "Engineering",
    icon: "cloud",
    color: "#0ea5e9",
  },
  {
    name: "Mobile Developer",
    description:
      "Verified proficiency in building native and cross-platform mobile applications",
    category: "Engineering",
    icon: "smartphone",
    color: "#16a34a",
  },
  {
    name: "UI/UX Designer",
    description:
      "Verified expertise in user interface design and user experience optimization",
    category: "Design",
    icon: "palette",
    color: "#e11d48",
  },
  {
    name: "Cybersecurity Analyst",
    description:
      "Verified skills in security assessment, vulnerability analysis, and security best practices",
    category: "Security",
    icon: "shield",
    color: "#dc2626",
  },
  {
    name: "Product Manager",
    description:
      "Verified capability in product strategy, roadmap planning, and stakeholder management",
    category: "Product",
    icon: "lightbulb",
    color: "#ea580c",
  },
];

const seedBadges = async () => {
  let created = 0;
  let updated = 0;

  for (const badgeData of DOMAIN_BADGES) {
    const existing = await VerificationBadge.findOne({ name: badgeData.name });

    if (existing) {
      // Update existing badge
      await VerificationBadge.findByIdAndUpdate(existing._id, badgeData);
      updated++;
    } else {
      // Create new badge
      await VerificationBadge.create(badgeData);
      created++;
    }
  }

  console.log(`Badges: ${created} created, ${updated} updated`);
};

const seed = async () => {
  try {
    const mongoUri = process.env.MONGO_URI || process.env.MONGODB_URI;
    if (!mongoUri) {
      throw new Error("MONGO_URI is not defined in .env");
    }

    console.log("Connecting to MongoDB...");
    await mongoose.connect(mongoUri);
    console.log("Connected successfully.");

    // Seed domain badges
    console.log("\nSeeding domain badges...");
    await seedBadges();

    // Seed curriculum data
    let created = 0;
    let skipped = 0;

    for (const entry of curriculumSeedData) {
      const exists = await Curriculum.findOne({
        universityCode: entry.universityCode,
        course: entry.course,
        branch: entry.branch,
        year: entry.year,
      });

      if (exists) {
        skipped++;
        continue;
      }

      await Curriculum.create(entry);
      created++;
    }

    console.log(`\nCurriculum: ${created} created, ${skipped} skipped`);
    console.log(`\nSeed process complete.`);

    process.exit(0);
  } catch (err) {
    console.error("Seed error:", err);
    process.exit(1);
  }
};

seed();
