import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";

// Import middleware
import { logger } from "./middleware/logger.js";
import { errorHandler } from "./middleware/errorHandler.js";

// Import routes
import apiRoutes from "./routes/index.js";

// Load environment variables
dotenv.config();

// ES modules don't have __dirname
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// Built-in middleware
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));

// Serve static files
app.use(express.static(path.join(__dirname, "../public")));

// Custom middleware
app.use(logger);

// API routes
const apiPrefix = process.env.API_PREFIX || "/api";
app.use(apiPrefix, apiRoutes);

// Root route
app.get("/", (req, res) => {
  res.json({
    message: "Welcome to Modern Express API!",
    version: "1.0.0",
    environment: process.env.NODE_ENV,
    endpoints: {
      health: `${apiPrefix}/health`,
      users: `${apiPrefix}/users`,
      auth: `${apiPrefix}/auth`,
    },
  });
});

// Error handling middleware (must be last)
app.use(errorHandler);

// 404 handler
app.use("*", (req, res) => {
  res.status(404).json({
    error: "Route not found",
    path: req.originalUrl,
    method: req.method,
  });
});

export default app;
