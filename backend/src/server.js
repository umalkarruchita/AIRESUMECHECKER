const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const morgan = require("morgan");

const env = require("./config/env");
const { connectDB } = require("./config/db");

const {
  notFoundHandler,
  errorHandler,
} = require("./middleware/errorHandler");

const healthRouter = require("./routes/health");
const authRouter = require("./routes/auth");
const resumeRouter = require("./routes/resumes");

const app = express();

app.set("trust proxy", 1);

// CORS
app.use(
  cors({
    origin: env.clientOrigins,
    credentials: true,
  })
);

// Body parsers
app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true, limit: "1mb" }));

// Cookies
app.use(cookieParser());

// Logger
if (!env.isProd) {
  app.use(morgan("dev"));
}

// Health check
app.use("/health", healthRouter);

// Auth routes
app.use("/api/auth", authRouter);

// Resume routes
app.use("/api/resumes", resumeRouter);

// Root route
app.get("/", (req, res) => {
  res.json({
    message: "AI Resume Checker API is running 🚀",
  });
});

// 404 handler - MUST be after all routes
app.use(notFoundHandler);

// Error handler - MUST be last
app.use(errorHandler);

// Start server
async function start() {
  try {
    await connectDB();

    app.listen(env.port, () => {
      console.log(
        `Server listening on http://localhost:${env.port} (${env.nodeEnv})`
      );
    });
  } catch (err) {
    console.error("Failed to start server:", err.message);
    process.exit(1);
  }
}

// Handle unhandled promise rejections
process.on("unhandledRejection", (err) => {
  console.error("Unhandled rejection:", err);
});

start();

module.exports = app;