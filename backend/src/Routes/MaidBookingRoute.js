// Routes/MaidBookingRoute.js
import express from "express";
import {
  createMaidBooking,
  getMyMaidBookings,
  getMaidBookingByRef,
  cancelMaidBooking,
  getAllMaidBookings,
  updateMaidBookingStatus,
  getMaidRoles,
  getMaidPackages,
  getAvailableMaids,
} from "../Controllers/MaidBookingController.js";

const maidBookingRoutes = express.Router();

// Public routes (for dropdown data)
maidBookingRoutes.get("/roles", getMaidRoles);
maidBookingRoutes.get("/packages", getMaidPackages);
maidBookingRoutes.get("/available-maids", getAvailableMaids);

// User routes (require authentication - add auth middleware)
maidBookingRoutes.post("/create", createMaidBooking);
maidBookingRoutes.get("/my-bookings", getMyMaidBookings);
maidBookingRoutes.get("/:ref", getMaidBookingByRef);
maidBookingRoutes.put("/cancel/:id", cancelMaidBooking);

// Admin routes
maidBookingRoutes.get("/admin/all", getAllMaidBookings);
maidBookingRoutes.put("/admin/status/:id", updateMaidBookingStatus);

export { maidBookingRoutes };