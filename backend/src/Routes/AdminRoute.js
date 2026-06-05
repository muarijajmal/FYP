import express from "express";

import { authMiddleware } from "../Middleware/auth.js";
import {
  createJob,
  createService,
  deleteJob,
  deleteService,
  getAllJobs,
  getAllServices,
  updateJob,
  updateService,
} from "../Controllers/AdminController.js";

const AdminRoutes = express.Router();
AdminRoutes.use(authMiddleware);
AdminRoutes.post("/services", createService);
AdminRoutes.get("/services", getAllServices);
AdminRoutes.put("/services/:id", updateService);
AdminRoutes.delete("/services/:id", deleteService);

AdminRoutes.post("/create", createJob);

AdminRoutes.get("/all", getAllJobs);

// Update job (admin or job owner)
AdminRoutes.put("/update/:id", updateJob);

// Delete job (admin or job owner)
AdminRoutes.delete("/delete/:id", deleteJob);

export { AdminRoutes };
