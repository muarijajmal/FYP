import express from "express";
import {
  cancelBooking,
  createBooking,
  getAllBookings,
  getBookingByRef,
  getDurations,
  getMyBookings,
  getProviders,
  updateBookingStatus,
} from "../Controllers/CleaningbookingController.js";

const cleaningBookingRoutes = express.Router();

// Public routes (for dropdown data)
cleaningBookingRoutes.get("/durations", getDurations);
cleaningBookingRoutes.get("/providers", getProviders);

// User routes (require authentication)
cleaningBookingRoutes.post("/create", createBooking);
cleaningBookingRoutes.get("/my-bookings", getMyBookings);
cleaningBookingRoutes.get("/:ref", getBookingByRef);
cleaningBookingRoutes.put("/cancel/:id", cancelBooking);

// Admin routes
cleaningBookingRoutes.get("/admin/all", getAllBookings);
cleaningBookingRoutes.put("/admin/status/:id", updateBookingStatus);

export { cleaningBookingRoutes };
