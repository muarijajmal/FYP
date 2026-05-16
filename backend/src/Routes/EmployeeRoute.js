import express from "express";
import multer from "multer";
import path from "path";
import {
  clearChat,
  completeJob,
  createJob,
  createProfile,
  createReview,
  createSupportTicket,
  createTransaction,
  getActiveJobs,
  getBankDetails,
  getChatMessages,
  getCompletedJobs,
  getDashboardStats,
  getJobById,
  getJobs,
  getPayment,
  getProfile,
  getRating,
  getReviews,
  getSupportTickets,
  getTransactions,
  requestWithdrawal,
  sendMessage,
  updateBankDetails,
  updateJobStatus,
  updateProfile,
  updateSupportTicket,
} from "../Controllers/EmployeeController.js";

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

// ============ PROFILE ROUTES ============
EmployeeRoutes.get("/profile", getProfile);
EmployeeRoutes.post("/create", createProfile);
EmployeeRoutes.put("/profile", upload.single("profileimage"), updateProfile);

// ============ RATING & REVIEWS ROUTES ============
EmployeeRoutes.get("/rating", getRating);
EmployeeRoutes.get("/reviews", getReviews);
EmployeeRoutes.post("/reviews", createReview);

// ============ JOB ROUTES ============
EmployeeRoutes.get("/jobs", getJobs);
EmployeeRoutes.get("/activejobs", getActiveJobs);
EmployeeRoutes.get("/completed", getCompletedJobs);
EmployeeRoutes.get("/:id", getJobById);
EmployeeRoutes.post("/create", createJob);
EmployeeRoutes.put("/status", updateJobStatus);
EmployeeRoutes.put("/complete", completeJob);

// ============ PAYMENT ROUTES ============
EmployeeRoutes.get("/payment", getPayment);
EmployeeRoutes.get("/transaction", getTransactions);
EmployeeRoutes.post("/createtransavtion", createTransaction);
EmployeeRoutes.post("/withdrewal", requestWithdrawal);

// ============ BANK DETAILS ROUTES ============
EmployeeRoutes.post("/bankdetails", getBankDetails);
EmployeeRoutes.put("/updatedetails", updateBankDetails);

// ============ SUPPORT TICKETS ROUTES ============
EmployeeRoutes.get("/support", getSupportTickets);
EmployeeRoutes.post("/support", createSupportTicket);
EmployeeRoutes.put("/updatesupport", updateSupportTicket);

// ============ CHAT ROUTES ============
EmployeeRoutes.get("/chat/messages", getChatMessages);
EmployeeRoutes.post("/chat/messages", sendMessage);
EmployeeRoutes.delete("/chat/clear", clearChat);

// ============ DASHBOARD STATS ============
EmployeeRoutes.get("/dashboard/stats", getDashboardStats);


export {EmployeeRoutes}
