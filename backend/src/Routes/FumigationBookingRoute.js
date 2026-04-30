import express from "express";
import { FumigationBookingController } from "../Controllers/FumigationBookingController.js";

const FumigationBookingRoute = express.Router();

FumigationBookingRoute.post("/submit", FumigationBookingController);

export { FumigationBookingRoute };
