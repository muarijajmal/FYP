import express from "express";
import {
  ClientJobPosting,
  getAllJobs,
} from "../Controllers/ClientJobPostingController.js";

const JobPostRoute = express.Router();
JobPostRoute.post("/create", ClientJobPosting);
JobPostRoute.post("/alljobs", getAllJobs);
export { JobPostRoute };
