import express from "express";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import cors from "cors";
import dbConnection from "./config/dbConnection.js";
import authRoutes from "./routes/auth.routes.js";
import careerDnaRoutes from "./routes/careerDna.routes.js";
import curriculumRoutes from "./routes/curriculum.routes.js";
import placementRoutes from "./routes/placement.routes.js";
import dossierRoutes from "./routes/dossier.routes.js";
import skillVerificationRoutes from "./routes/skillVerification.routes.js";
import studentCompaniesRoutes from "./routes/studentCompanies.routes.js";

dotenv.config();

const app = express();

const allowedOrigins = [
  "http://localhost:5173",
  "https://hiresights.vercel.app",
  "https://hiresight-aditya.vercel.app",
];

app.use(
  cors({
    origin: function (origin, callback) {
      // Allow requests with no origin (like mobile apps or curl requests)
      if (!origin) return callback(null, true);
      if (allowedOrigins.indexOf(origin) !== -1 || origin.endsWith(".vercel.app")) {
        return callback(null, true);
      } else {
        return callback(null, new Error("Not allowed by CORS"));
      }
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  }),
);

app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ extended: true, limit: "50mb" }));
app.use(cookieParser());

// Connect to MongoDB
dbConnection();

app.get("/", (req, res) => {
  res.send("API is running...");
});

app.get("/health", (req, res) => {
  res.status(200).json({ status: "OK", timestamp: new Date() });
});

// Routes
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/career-dna", careerDnaRoutes);
app.use("/api/v1/curriculum", curriculumRoutes);
app.use("/api/v1/placement", placementRoutes);
app.use("/api/v1/dossier", dossierRoutes);
app.use("/api/v1/skill-verification", skillVerificationRoutes);
app.use("/api/v1/student-companies", studentCompaniesRoutes);

app.use((err, req, res, next) => {
  const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  res.status(statusCode).json({
    message: err.message,
    stack: process.env.NODE_ENV === "production" ? null : err.stack,
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
