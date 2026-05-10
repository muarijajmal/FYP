import express from "express";
import {
    addSavedItem,
  addToCart,
  cancelBooking,
  clearAllNotifications,
  clearChat,
  createBooking,
  createNotification,
  createOrder,
  createProfile,
  createSupportTicket,
  getBookings,
  getCart,
  getChatMessages,
  getNotifications,
  getOrders,
  getProfile,
  getSavedItems,
  getSupportTickets,
  markNotificationAsRead,
  removeFromCart,
  removeSavedItem,
  sendMessage,
  updateBooking,
  updateCart,
  updateOrderStatus,
  updateProfile,
  updateSupportTicket,
} from "../Controllers/ClientController.js";

const ClientRoutes = express.Router();
// ============ PROFILE ROUTES ============
ClientRoutes.get("/profile", getProfile);
ClientRoutes.post("/create", createProfile);
ClientRoutes.put("/update", updateProfile);
// ============ CART ROUTES ============
ClientRoutes.get("/cart", getCart);
ClientRoutes.put("/updatecart", updateCart);
ClientRoutes.post("/addtocart", addToCart);
ClientRoutes.delete("/deletecart", removeFromCart);

// ============ ORDERS ROUTES ==========
ClientRoutes.get("/orders", getOrders);
ClientRoutes.post("/createorders", createOrder);
ClientRoutes.put("/orders/:id", updateOrderStatus);

// ============ BOOKINGS ROUTES ============
ClientRoutes.get("/bookings", getBookings);
ClientRoutes.post("/createbooking", createBooking);
ClientRoutes.put("booking/:id", updateBooking);
ClientRoutes.delete("/booking/delete", cancelBooking);

// ============ CHAT ROUTES ============
ClientRoutes.get("/chat/messages", getChatMessages);
ClientRoutes.post("/chat/send", sendMessage);
ClientRoutes.delete("/chat/clear", clearChat);

// ============ SAVED ITEMS ROUTES ============
ClientRoutes.get("/saveditem" , getSavedItems )
ClientRoutes.post("/addsaveditem" , addSavedItem)
ClientRoutes.delete("/delete/:id" , removeSavedItem)

// ============ NOTIFICATIONS ROUTES ============
ClientRoutes.get("/notification" , getNotifications)
ClientRoutes.post("/createnotif" , createNotification)
ClientRoutes.delete("/del", markNotificationAsRead)
ClientRoutes.delete("/delete" , clearAllNotifications)

// ============ SUPPORT TICKETS ROUTES ============
ClientRoutes.get("/support" , getSupportTickets)
ClientRoutes.post("/create/ticket", createSupportTicket)
ClientRoutes.put("/updateticket" , updateSupportTicket)



export { ClientRoutes };
