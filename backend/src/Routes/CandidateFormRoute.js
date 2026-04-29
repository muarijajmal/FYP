import express from "express";
import { CandidateFormController } from "../Controllers/CandidateFormController.js";

const CandidateFormRouter = express.Router();
CandidateFormRouter.post("/createcandidate", CandidateFormController);
export { CandidateFormRouter };
