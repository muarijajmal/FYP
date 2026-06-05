// routes/cvRoutes.js
import express from "express";
import {
  createCV,
  deleteCV,
  getCVById,
  getUserCVs,
  trackDownload,
  updateCV,
} from "../Controllers/CVController.js";
import { authMiddleware } from "../Middleware/auth.js";

const CVRoutes = express.Router();
CVRoutes.use(authMiddleware);

// Public routes
CVRoutes.post("/create", createCV);
CVRoutes.get("/track-download/:id", trackDownload);

// Protected routes (with authentication middleware if needed)
CVRoutes.get("/cvs", getUserCVs);
CVRoutes.get("/:id", getCVById);
CVRoutes.put("/update/:id", updateCV);
CVRoutes.delete("/delete/:id", deleteCV);

export { CVRoutes };
