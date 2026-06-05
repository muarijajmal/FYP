import express from "express";
import {
  ClientJobPosting,
  getAllJobs,
} from "../Controllers/ClientJobPostingController.js";
import { authMiddleware } from "../Middleware/auth.js";

const JobPostRoute = express.Router();
JobPostRoute.use(authMiddleware);
JobPostRoute.post("/create", ClientJobPosting);
JobPostRoute.get("/all", getAllJobs);
export { JobPostRoute };
