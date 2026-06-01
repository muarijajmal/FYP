// backend/Routes/FumigationBookingRoute.js

import express from "express";

import {
  createFumigationBooking,
  getMyFumigationBookings,
  getFumigationBookingById,
  updateFumigationBooking,
  cancelFumigationBooking,
  deleteFumigationBooking,
} from "../Controllers/FumigationBookingController.js";
import { authMiddleware } from "../Middleware/auth.js";

const FumigationBookingRoute = express.Router();

// Public route (no auth required for booking)

// Protected routes (auth required)
FumigationBookingRoute.use(authMiddleware); // Apply auth middleware to all below routes

FumigationBookingRoute.post("/submit", createFumigationBooking);
// GET routes
FumigationBookingRoute.get("/mybookings", getMyFumigationBookings);
FumigationBookingRoute.get("/booking/:id", getFumigationBookingById);

// PUT/PATCH routes
FumigationBookingRoute.put("/update/:id", updateFumigationBooking);
FumigationBookingRoute.put("/cancel/:id", cancelFumigationBooking);

// DELETE route (admin only - will be handled in controller)
FumigationBookingRoute.delete("/delete/:id", deleteFumigationBooking);

export { FumigationBookingRoute };
