import express from "express";
import {
  getSubmissionByEmail,
  getSubmissions,
  submitInterviewTraining,
} from "../Controllers/InterviewTrainingController.js";

const InterviewTrainingRoutes = express.Router();

InterviewTrainingRoutes.post("/submit", submitInterviewTraining);
InterviewTrainingRoutes.get("/submissions", getSubmissions);
InterviewTrainingRoutes.get("/submission/:email", getSubmissionByEmail);

export { InterviewTrainingRoutes };
