import mongoose from "mongoose";
import dotenv from "dotenv";
import { Curriculum } from "../models/curriculum.model.js";
import { curriculumSeedData } from "../data/curriculumSeed.js";

dotenv.config();

const seed = async () => {
    try {
        const mongoUri = process.env.MONGODB_URI;
        if (!mongoUri) {
            throw new Error("MONGODB_URI is not defined in .env");
        }

        console.log("Connecting to MongoDB...");
        await mongoose.connect(mongoUri);
        console.log("Connected successfully.");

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

        console.log(`Seed process complete.`);
        console.log(`Total created: ${created}`);
        console.log(`Total skipped (already exist): ${skipped}`);

        process.exit(0);
    } catch (err) {
        console.error("Seed error:", err);
        process.exit(1);
    }
};

seed();
