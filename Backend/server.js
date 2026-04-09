import express from "express";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import cors from "cors";
import dbConnection from "./config/dbConnection.js";
import authRoutes from "./routes/auth.routes.js";
import careerDnaRoutes from "./routes/careerDna.routes.js";
import curriculumRoutes from "./routes/curriculum.routes.js";

dotenv.config();

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(cors({
    origin: function(origin, callback) {
        if(!origin) return callback(null, true);
        return callback(null, origin);
    },
    credentials: true
}));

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

app.use((err, req, res, next) => {
    const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
    res.status(statusCode).json({
        message: err.message,
        stack: process.env.NODE_ENV === 'production' ? null : err.stack,
    });
});

const PORT = process.env.PORT || 5000;


async function startServer() {
    try {
        await dbConnection();
        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    } catch (error) {
        console.error("Failed to connect to MongoDB. Server not started.");
        process.exit(1);
    }
}

startServer();

