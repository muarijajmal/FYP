import express from "express";
import { SignupController } from "../Controllers/SignupController.js";

const router = express.Router();

router.post("/user", SignupController);

export { router };
