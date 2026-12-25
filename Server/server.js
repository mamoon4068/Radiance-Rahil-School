import "dotenv/config";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import mongoose from "mongoose";

import connectDB from "./config/db.js";
import announcementRoutes from "./routes/announcementRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import tickerRoutes from "./routes/tickerRoutes.js";
import mediaRoutes from "./routes/mediaRoutes.js";
import admissionEnquiryRoutes from "./routes/admissionEnquiryRoutes.js";

const app = express();
const port = Number(process.env.PORT || 5000);

const databaseRequired = (_req, res, next) => {
  if (mongoose.connection.readyState !== 1) {
    return res.status(503).json({
      success: false,
      message: "Database is temporarily unavailable. Please try again shortly.",
    });
  }

  next();
};

const required = [
  "MONGODB_URI",
  "JWT_SECRET",
  "ADMIN_EMAIL",
  "ADMIN_PASSWORD_HASH",
];

const missing = required.filter((key) => !process.env[key]);
if (missing.length) {
  throw new Error("Missing environment variables: " + missing.join(", "));
}

const proxyHops = Number(process.env.TRUST_PROXY_HOPS || 0);
if (Number.isInteger(proxyHops) && proxyHops > 0) {
  app.set("trust proxy", proxyHops);
}

app.use(helmet());
const frontendOrigin = process.env.FRONTEND_URL || process.env.CLIENT_URL;
const allowedOrigins = frontendOrigin ? [frontendOrigin] : [];

if (process.env.NODE_ENV !== "production") {
  allowedOrigins.push(/^https?:\/\/(?:localhost|127\.0\.0\.1|\[::1\])(?::\d+)?$/i);
}

app.use(cors({ origin: allowedOrigins }));
app.use(express.json({ limit: "20kb" }));

app.get("/api/health", (_req, res) => {
  res.status(200).json({
    success: true,
    message: "School server is running",
    database: mongoose.connection.readyState === 1 ? "connected" : "unavailable",
  });
});

app.use("/api/announcements", databaseRequired, announcementRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/ticker", databaseRequired, tickerRoutes);
app.use("/api/media", databaseRequired, mediaRoutes);
app.use("/api/admission-enquiries", databaseRequired, admissionEnquiryRoutes);

app.use((error, _req, res, next) => {
  if (res.headersSent) return next(error);

  if (error.name === "ValidationError" || error.name === "CastError") {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }

  if (error.status === 400 || error.status === 413) {
    return res.status(error.status).json({
      success: false,
      message: error.status === 413 ? "Request body too large" : "Invalid request body",
    });
  }

  console.error(error.name);
  res.status(500).json({
    success: false,
    message: "Internal server error",
  });
});

app.listen(port, () => {
  console.log("Server running on port " + port);
});

const connectDatabaseWithRetry = async () => {
  let retryDelay = 2000;

  while (mongoose.connection.readyState !== 1) {
    try {
      await connectDB();
    } catch (error) {
      const cause = error.cause || error;
      const errorCode = cause.code ? `, code ${cause.code}` : "";

      console.error(
        `MongoDB connection failed (${cause.name || "unknown"}${errorCode}). Retrying in ${retryDelay / 1000}s.`
      );

      await new Promise((resolve) => setTimeout(resolve, retryDelay));
      retryDelay = Math.min(retryDelay * 2, 30000);
    }
  }
};

void connectDatabaseWithRetry();
