// backend/routes/EmployeeJobApplicationRoute.js

import express from "express";
import {
  createJobApplication,
  deleteApplication,
  getAllApplications,
  getApplicationById,
  getMyApplications,
  updateApplication,
  updateApplicationStatus,
} from "../Controllers/EmployeeJobApplyController.js";
import { authMiddleware } from "../Middleware/auth.js";

const EmployeeJobApplicationRoute = express.Router();

EmployeeJobApplicationRoute.post("/submit", createJobApplication);

// Protected routes (auth required)
EmployeeJobApplicationRoute.use(authMiddleware);

// GET routes
EmployeeJobApplicationRoute.get("/myapplications", getMyApplications);
EmployeeJobApplicationRoute.get("/application/:id", getApplicationById);
EmployeeJobApplicationRoute.get("/all", getAllApplications); // Admin only

// PUT routes
EmployeeJobApplicationRoute.put("/update/:id", updateApplication);
EmployeeJobApplicationRoute.put("/status/:id", updateApplicationStatus); // Admin only

// DELETE route
EmployeeJobApplicationRoute.delete("/delete/:id", deleteApplication);

export { EmployeeJobApplicationRoute };
