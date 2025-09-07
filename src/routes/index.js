import express from "express";
import userRoutes from "./users.js";
import authRoutes from "./auth.js";

const router = express.Router();

// Health check endpoint
router.get("/health", (req, res) => {
  res.json({
    status: "OK",
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    memory: process.memoryUsage(),
    version: process.version,
  });
});

// Route modules
router.use("/users", userRoutes);
router.use("/auth", authRoutes);

export default router;
