// backend/routes/EmployeeJobApplicationRoute.js
import express from "express";

import { EmployeeJobApplicationController } from "../Controllers/EmployeeJobApplyController.js";

const EmployeeJobApplicationRoute = express.Router();

EmployeeJobApplicationRoute.post("/submit", EmployeeJobApplicationController);

export { EmployeeJobApplicationRoute };
