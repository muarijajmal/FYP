// routes/cvRoutes.js
import express from "express";
import { createCV, deleteCV, getCVById, getUserCVs, trackDownload, updateCV } from "../Controllers/CVController.js";


const CVRoutes = express.Router();

// Public routes
CVRoutes.post("/create", createCV);
CVRoutes.get("/track-download/:id", trackDownload);

// Protected routes (with authentication middleware if needed)
CVRoutes.get("/user/:userId", getUserCVs);
CVRoutes.get("/:id", getCVById);
CVRoutes.put("/update/:id", updateCV);
CVRoutes.delete("/delete/:id", deleteCV);

export  {CVRoutes};