import express from "express";
import multer from "multer";
import path from "path";
import {
  createOrder,
  createProduct,
  createProfile,
  createReview,
  createSupportTicket,
  deleteProduct,
  getDashboardData,
  getOrders,
  getPayment,
  getProductById,
  getProducts,
  getProfile,
  getReviews,
  getSellerStats,
  getSupportTickets,
  getTransactions,
  requestWithdrawal,
  updateOrderStatus,
  updateProduct,
  updateProfile,
} from "../Controllers/SellerController";

const SellerRoutes = express.Router();
// Configure multer for file upload
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/seller/");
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
SellerRoutes.get("/profile", getProfile);
SellerRoutes.post("/profile", createProfile);
SellerRoutes.put("/profile", upload.single("storeLogo"), updateProfile);
SellerRoutes.get("/stats", getSellerStats);

// ============ PRODUCT ROUTES ============
SellerRoutes.get("/products", getProducts);
SellerRoutes.get("/products/:id", getProductById);
SellerRoutes.post("/products", createProduct);
SellerRoutes.put("/products/:id", updateProduct);
SellerRoutes.delete("/products/:id", deleteProduct);

// ============ ORDER ROUTES ============
SellerRoutes.get("/orders", getOrders);
SellerRoutes.post("/orders", createOrder);
SellerRoutes.put("/orders/:id/status", updateOrderStatus);

// ============ PAYMENT ROUTES ============
SellerRoutes.get("/payment", getPayment);
SellerRoutes.get("/transactions", getTransactions);
SellerRoutes.post("/payment/withdraw", requestWithdrawal);

// ============ REVIEW ROUTES ============
SellerRoutes.get("/reviews", getReviews);
SellerRoutes.post("/reviews", createReview);

// ============ SUPPORT ROUTES ============
SellerRoutes.get("/support/tickets", getSupportTickets);
SellerRoutes.post("/support/tickets", createSupportTicket);

// ============ DASHBOARD ROUTES ============
SellerRoutes.get("/dashboard", getDashboardData);

export { SellerRoutes };
