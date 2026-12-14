import mongoose from "mongoose";
import dbConnection from "../config/dbConnection.js";
import { KnowledgeChunk } from "../models/knowledgeChunk.model.js";
import { KnowledgeDocument } from "../models/knowledgeDocument.model.js";
import { TpoReport } from "../models/tpoReport.model.js";
import { TrainingIntervention } from "../models/trainingIntervention.model.js";
import { User } from "../models/user.model.js";
import { DEMO_INSTITUTION } from "./seedDemo.js";

const legacyInstitution = "Apex Institute of Technology (Demo)";
const legacyShowcaseTitle = "Apex Institute 2026 Placement Showcase (Demo)";

try {
  await dbConnection();

  const results = await Promise.all([
    User.updateMany(
      { isDemo: true, college: legacyInstitution },
      { $set: { college: DEMO_INSTITUTION } },
    ),
    TrainingIntervention.updateMany(
      { isDemo: true, institution: legacyInstitution },
      { $set: { institution: DEMO_INSTITUTION } },
    ),
    KnowledgeDocument.updateMany(
      { institution: legacyInstitution },
      { $set: { institution: DEMO_INSTITUTION } },
    ),
    KnowledgeChunk.updateMany(
      { institution: legacyInstitution },
      { $set: { institution: DEMO_INSTITUTION } },
    ),
    TpoReport.updateMany(
      { isDemo: true, title: legacyShowcaseTitle },
      { $set: { title: "ITS Engineering College 2026 Placement Showcase (Demo)" } },
    ),
  ]);

  const [users, interventions, documents, chunks, showcases] = results.map(
    ({ modifiedCount }) => modifiedCount,
  );
  console.log("Renamed demo records", { users, interventions, documents, chunks, showcases });
} catch (error) {
  console.error("Demo institution rename failed:", error.message);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
