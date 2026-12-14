import express from "express";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import cors from "cors";
import mongoose from "mongoose";
import dbConnection from "./config/dbConnection.js";
import authRoutes from "./routes/auth.routes.js";
import careerDnaRoutes from "./routes/careerDna.routes.js";
import curriculumRoutes from "./routes/curriculum.routes.js";
import placementRoutes from "./routes/placement.routes.js";
import dossierRoutes from "./routes/dossier.routes.js";
import skillVerificationRoutes from "./routes/skillVerification.routes.js";
import studentCompaniesRoutes from "./routes/studentCompanies.routes.js";
import knowledgeRoutes from "./routes/knowledge.routes.js";
import intelligenceRoutes from "./routes/intelligence.routes.js";
import { recoverExpiredTasks } from "./services/ai/taskQueue.service.js";
import { advanceIngestionTask } from "./services/ai/ingestion.service.js";

dotenv.config();

const app = express();
app.disable("x-powered-by");

// Security headers
app.use((req, res, next) => {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-Frame-Options", "DENY");
  res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
  res.setHeader("X-XSS-Protection", "1; mode=block");
  next();
});

const envOrigins = (process.env.ALLOWED_ORIGINS || "")
  .split(",")
  .map((o) => o.trim())
  .filter(Boolean);

const allowedOrigins = Array.from(
  new Set([
    "http://localhost:5173",
    "http://localhost:4173",
    "https://hiresights.vercel.app",
    "https://hiresight-aditya.vercel.app",
    ...(process.env.CLIENT_URL ? [process.env.CLIENT_URL.trim()] : []),
    ...envOrigins,
  ]),
);

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(new Error("Not allowed by CORS"));
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  }),
);

// Vercel serverless payload limit is 4.5MB
app.use(express.json({ limit: "4mb" }));
app.use(express.urlencoded({ extended: true, limit: "4mb" }));
app.use(cookieParser());

// Basic NoSQL injection sanitization for req.body (strips keys starting with '$' or containing '.')
function sanitizeObject(obj) {
  if (!obj || typeof obj !== "object") return obj;
  if (Array.isArray(obj)) {
    for (let i = 0; i < obj.length; i++) sanitizeObject(obj[i]);
    return obj;
  }
  for (const key of Object.keys(obj)) {
    if (key.startsWith("$") || key.includes(".")) {
      delete obj[key];
    } else {
      sanitizeObject(obj[key]);
    }
  }
  return obj;
}

app.use((req, _res, next) => {
  if (req.body) sanitizeObject(req.body);
  next();
});

// Lightweight in-memory rate limiter for auth endpoints (per warm instance)
const authBuckets = new Map();
function authRateLimit(req, res, next) {
  if (process.env.NODE_ENV === "test") return next();
  const key = req.ip || req.headers["x-forwarded-for"] || "unknown";
  const now = Date.now();
  const windowMs = 15 * 60 * 1000;
  const maxReqs = 40;
  const entry = authBuckets.get(key) || { count: 0, resetAt: now + windowMs };
  if (now > entry.resetAt) {
    entry.count = 0;
    entry.resetAt = now + windowMs;
  }
  entry.count += 1;
  authBuckets.set(key, entry);
  res.setHeader("X-RateLimit-Limit", String(maxReqs));
  res.setHeader("X-RateLimit-Remaining", String(Math.max(0, maxReqs - entry.count)));
  if (entry.count > maxReqs) {
    return res.status(429).json({ message: "Too many authentication attempts. Please try again later." });
  }
  next();
}

app.get("/", (_req, res) => {
  res.send("API is running...");
});

app.get("/health", async (_req, res) => {
  let dbState = mongoose.connection.readyState;
  if (dbState !== 1) {
    try {
      await dbConnection();
      dbState = mongoose.connection.readyState;
    } catch {
      dbState = mongoose.connection.readyState;
    }
  }
  res.status(dbState === 1 ? 200 : 503).json({
    status: dbState === 1 ? "OK" : "DEGRADED",
    database: dbState === 1 ? "connected" : "disconnected",
    timestamp: new Date().toISOString(),
  });
});

// Ensure MongoDB connection is ready for API routes (warm-cached on Vercel)
app.use("/api/v1", async (_req, _res, next) => {
  try {
    await dbConnection();
    next();
  } catch (err) {
    next(err);
  }
});

// Routes
app.use("/api/v1/auth/login", authRateLimit);
app.use("/api/v1/auth/register", authRateLimit);
app.use("/api/v1/auth/demo-login", authRateLimit);
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/career-dna", careerDnaRoutes);
app.use("/api/v1/curriculum", curriculumRoutes);
app.use("/api/v1/placement", placementRoutes);
app.use("/api/v1/dossier", dossierRoutes);
app.use("/api/v1/skill-verification", skillVerificationRoutes);
app.use("/api/v1/student-companies", studentCompaniesRoutes);
app.use("/api/v1/knowledge", knowledgeRoutes);
app.use("/api/v1/intelligence", intelligenceRoutes);

// Vercel Cron endpoint protected by CRON_SECRET
app.get("/api/v1/cron/maintenance", async (req, res) => {
  const cronSecret = process.env.CRON_SECRET;
  const authHeader = req.headers.authorization || "";
  if (cronSecret && authHeader !== `Bearer ${cronSecret}`) {
    return res.status(401).json({ message: "Unauthorized cron invocation" });
  }
  try {
    const expired = await recoverExpiredTasks(3);
    let advanced = 0;
    for (const t of expired) {
      if (t.taskType === "rag_ingest") {
        await advanceIngestionTask(t._id).catch(() => null);
        advanced++;
      }
    }
    res.status(200).json({ ok: true, recovered: expired.length, advanced });
  } catch (err) {
    res.status(500).json({ ok: false, message: err.message });
  }
});

app.use((err, _req, res, _next) => {
  const statusCode = err.message === "Not allowed by CORS" ? 403 : res.statusCode === 200 ? 500 : res.statusCode;
  res.status(statusCode).json({
    message: statusCode === 500 && process.env.NODE_ENV === "production" ? "Internal server error" : err.message,
    stack: process.env.NODE_ENV === "production" ? undefined : err.stack,
  });
});

const PORT = process.env.PORT || 5000;
if (!process.env.VERCEL && process.env.NODE_ENV !== "test") {
  dbConnection()
    .then(() => {
      app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
      });
    })
    .catch((err) => {
      console.error("Failed to start server:", err.message);
      process.exit(1);
    });
}

export default app;
