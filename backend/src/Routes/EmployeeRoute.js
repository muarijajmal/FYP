import express from "express";
import multer from "multer";
import path from "path";
import {
  completeJob,
  createProfile,
  createSupportTicket,
  createTransaction,

  getDashboardStats,
  getEmployeeRating,
  getMyJobs,
  getPayment,
  getProfile,
  getSupportTickets,
  getTransactions,
  getWalletDetails,
  requestWithdrawal,

  updateMyJobStatus,
  updateProfile,
  updateSupportTicket,
  updateWalletDetails,
} from "../Controllers/EmployeeController.js";
import { authMiddleware } from "../Middleware/auth.js";

const EmployeeRoutes = express.Router();

// Configure multer for file upload
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/");
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  },
});

const upload = multer({
  storage: storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith("image/")) {
      cb(null, true);
    } else {
      cb(new Error("Only images are allowed"));
    }
  },
});

EmployeeRoutes.use(authMiddleware);

// ============ PROFILE ROUTES ============
EmployeeRoutes.get("/profile", getProfile);
EmployeeRoutes.post("/profile", upload.single("profileImage"), createProfile);
EmployeeRoutes.put("/profile", upload.single("profileImage"), updateProfile);

// ============ RATING & REVIEWS ROUTES ============
EmployeeRoutes.get("/rating", getEmployeeRating);

// ============ JOB ROUTES ============
EmployeeRoutes.get("/jobs", getMyJobs);
EmployeeRoutes.put("/jobs/:jobId/status", updateMyJobStatus);
EmployeeRoutes.put("/complete", completeJob);

// ============ PAYMENT ROUTES ============
EmployeeRoutes.get("/payment", getPayment);
EmployeeRoutes.get("/transaction", getTransactions);
EmployeeRoutes.post("/createtransavtion", createTransaction);
EmployeeRoutes.post("/withdrewal", requestWithdrawal);

// ============ BANK DETAILS ROUTES ============
EmployeeRoutes.get("/wallet", getWalletDetails);
EmployeeRoutes.post("/wallet", updateWalletDetails);
EmployeeRoutes.put("/wallet", updateWalletDetails);

// ============ SUPPORT TICKETS ROUTES ============
EmployeeRoutes.get("/support", getSupportTickets);
EmployeeRoutes.post("/support", createSupportTicket);
EmployeeRoutes.put("/updatesupport", updateSupportTicket);

// ============ DASHBOARD STATS ============
EmployeeRoutes.get("/dashboard", getDashboardStats);

export { EmployeeRoutes };
