const dotenv = require("dotenv");

// Load .env locally.
// On Render, environment variables are provided automatically.
dotenv.config();
console.log("MONGO_URI available:", !!process.env.MONGO_URI);
console.log("JWT_SECRET available:", !!process.env.JWT_SECRET);
console.log("NODE_ENV:", process.env.NODE_ENV);

const required = ["MONGO_URI", "JWT_SECRET"];

const missing = required.filter((key) => !process.env[key]);

if (missing.length) {
  console.error(`Missing required env vars: ${missing.join(", ")}`);
  process.exit(1);
}

module.exports = {
  nodeEnv: process.env.NODE_ENV || "development",

  port: Number(process.env.PORT) || 5000,

  mongoUri: process.env.MONGO_URI,

  jwtSecret: process.env.JWT_SECRET,

  jwtExpiresIn: process.env.JWT_EXPIRES_IN || "7d",

  cookieName: process.env.COOKIE_NAME || "arr_token",

  clientOrigins: (
    process.env.CLIENT_ORIGIN ||
    "http://localhost:5173,http://localhost:5174"
  )
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean),

  geminiApiKey: process.env.GEMINI_API_KEY || "",

  geminiModel: process.env.GEMINI_MODEL || "gemini-2.5-flash",

  isProd: process.env.NODE_ENV === "production",
};