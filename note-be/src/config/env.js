import dotenv from "dotenv";
dotenv.config();

/**
 * Validates that all required environment variables are set in production.
 * In development, provides safe defaults for non-secret values only.
 */
const requiredInProduction = [
  "MONGODB_URI",
  "JWT_SECRET",
  "REFRESH_TOKEN_SECRET",
  "FRONTEND_URL",
];

if (process.env.NODE_ENV === "production") {
  const missing = requiredInProduction.filter((key) => !process.env[key]);
  if (missing.length > 0) {
    console.error(
      `FATAL: Missing required environment variables: ${missing.join(", ")}`,
    );
    process.exit(1);
  }
}

export const env = {
  PORT: parseInt(process.env.PORT, 10) || 4000,
  NODE_ENV: process.env.NODE_ENV || "development",
  MONGODB_URI: process.env.MONGODB_URI || "mongodb://localhost:27017/note-app",
  JWT_SECRET: process.env.JWT_SECRET,
  REFRESH_TOKEN_SECRET: process.env.REFRESH_TOKEN_SECRET,
  FRONTEND_URL: process.env.FRONTEND_URL || "http://localhost:3000",
  EMAIL_SERVICE: process.env.EMAIL_SERVICE || "ethereal",
  EMAIL_USER: process.env.EMAIL_USER || "",
  EMAIL_PASSWORD: process.env.EMAIL_PASSWORD || "",
};

// In development, warn if JWT secrets are missing (server will still start)
if (env.NODE_ENV === "development") {
  if (!env.JWT_SECRET) {
    env.JWT_SECRET = "dev-only-jwt-secret-do-not-use-in-production";
    console.warn(
      "WARNING: JWT_SECRET not set. Using insecure default. Set it in .env for development.",
    );
  }
  if (!env.REFRESH_TOKEN_SECRET) {
    env.REFRESH_TOKEN_SECRET =
      "dev-only-refresh-secret-do-not-use-in-production";
    console.warn(
      "WARNING: REFRESH_TOKEN_SECRET not set. Using insecure default. Set it in .env for development.",
    );
  }
}
