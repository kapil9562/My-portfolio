import "dotenv/config";

import express from "express";
import cors from "cors";
import { rateLimit } from "express-rate-limit";
import chatRouter from "./src/routes/chat.route.js";
import { createServer } from "http"

const app = express();

const PORT = process.env.PORT || 8000;

// Trust Render proxy
app.set("trust proxy", 1);

// CORS configuration
const allowedOrigins = [
    process.env.CLIENT_URL,
    "http://localhost:4173",
].filter(Boolean);

app.use(
    cors({
        origin: (origin, callback) => {
            if (!origin || allowedOrigins.includes(origin)) {
                return callback(null, true);
            }

            return callback(new Error("Not allowed by CORS"));
        },
        credentials: true
    })
);

// Body parser
app.use(express.json({ limit: "10kb" }));

// Rate limiter
const chatLimiter = rateLimit({
    windowMs: 60 * 1000,
    limit: 10,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    message: {
        success: false,
        message: "Too many requests. Please try again later.",
    },
});

// Health check
app.get("/healthz", (req, res) => {
    res.json({
        status: "ok"
    });
});

// Chat API
app.use("/api/chat", chatLimiter, chatRouter);

// Error handler
app.use((err, req, res, next) => {
    console.error("Server Error:", err.message);

    res.status(500).json({
        success: false,
        message: "Internal server error.",
    });
});

const server = createServer(app);

server.listen(PORT, () => {
    console.log(`Server running on ${PORT}`);
});