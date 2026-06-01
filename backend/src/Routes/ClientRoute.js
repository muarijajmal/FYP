import express from "express";
import {
  addSavedItem,
  addToCart,
  cancelBooking,
  clearAllNotifications,
  createBooking,
  createNotification,
  createOrder,
  createProfile,
  createSupportTicket,
  getBookings,
  getCart,
  getNotifications,
  getOrders,
  getProfile,
  getSavedItems,
  getSupportTickets,
  markNotificationAsRead,
  removeFromCart,
  removeSavedItem,
  updateBooking,
  updateCart,
  updateOrderStatus,
  updateProfile,
  updateSupportTicket,
} from "../Controllers/ClientController.js";
import { authMiddleware } from "../Middleware/auth.js";
import multer from "multer";
import path from "path";
import { fileURLToPath } from "url";

const ClientRoutes = express.Router();

// const __filename = fileURLToPath(import.meta.url);
// const __dirname = path.dirname(__filename);

// ✅ Destination sahi set karo
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "C:/Users/o/OneDrive/Desktop/FYP/backend/uploads");
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  },
});

const upload = multer({
  storage: storage,
  limits: { fileSize: 5 * 1024 * 1024 },
});

ClientRoutes.use(authMiddleware);
// ============ PROFILE ROUTES ============
ClientRoutes.get("/profile", getProfile);
ClientRoutes.post("/profile", upload.single("profileImage"), createProfile);
ClientRoutes.put("/profile", upload.single("profileImage"), updateProfile);
// ============ CART ROUTES ============
ClientRoutes.get("/cart", getCart);
ClientRoutes.put("/updatecart", updateCart);
ClientRoutes.post("/addtocart", addToCart);
ClientRoutes.delete("/deletecart", removeFromCart);

// ============ ORDERS ROUTES ==========
ClientRoutes.get("/orders", getOrders);
ClientRoutes.post("/orders", createOrder);
ClientRoutes.put("/orders/:id", updateOrderStatus);

// ============ BOOKINGS ROUTES ============
ClientRoutes.get("/bookings", getBookings);
ClientRoutes.post("/bookings", createBooking);
ClientRoutes.put("/bookings/:id", updateBooking);
ClientRoutes.delete("/bookings/:id", cancelBooking);

// ============ SAVED ITEMS ROUTES ============
ClientRoutes.get("/saveditem", getSavedItems);
ClientRoutes.post("/addsaveditem", addSavedItem);
ClientRoutes.delete("/delete/:id", removeSavedItem);

// ============ NOTIFICATIONS ROUTES ============
ClientRoutes.get("/notification", getNotifications);
ClientRoutes.post("/createnotif", createNotification);
ClientRoutes.delete("/delete", markNotificationAsRead);
ClientRoutes.delete("/delete", clearAllNotifications);

// ============ SUPPORT TICKETS ROUTES ============
ClientRoutes.get("/support", getSupportTickets);
ClientRoutes.post("/create/ticket", createSupportTicket);
ClientRoutes.put("/updateticket", updateSupportTicket);

export { ClientRoutes };
