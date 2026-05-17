import express from "express";
import { authMiddleware } from "../Middleware/auth.js";
import {
  adminReply,
  getAllChats,
  getMessages,
  sendMessage,
} from "../Controllers/ChatController.js";

const ChatRoutes = express.Router();

// ✅ All routes protected
ChatRoutes.use(authMiddleware);

// User routes
ChatRoutes.get("/", getMessages); // GET /api/chat
ChatRoutes.post("/", sendMessage); // POST /api/chat

// Admin routes
ChatRoutes.get("/admin/all", getAllChats); // GET /api/chat/admin/all
ChatRoutes.post("/admin/:chatId/reply", adminReply); // POST /api/chat/admin/:chatId/reply

export { ChatRoutes };
