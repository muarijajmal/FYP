// =============================================
// GET MESSAGES - User Apni Chat Dekhe

import { Chat } from "../models/ChatSchema.js";

// =============================================
const getMessages = async (req, res) => {
  try {
    const userId = req.user.id;
    const userRole = req.user.role;

    // ✅ Find user ki chat
    let chat = await Chat.findOne({ user: userId });

    if (!chat) {
      return res.status(200).json({
        success: true,
        data: [],
        message: "No messages yet",
      });
    }

    res.status(200).json({
      success: true,
      data: chat.messages,
      userRole: chat.userRole,
    });
  } catch (error) {
    console.error("Get messages error:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// =============================================
// SEND MESSAGE - User Admin Ko Message Bheje
// =============================================
const sendMessage = async (req, res) => {
  try {
    const userId = req.user.id;
    const userRole = req.user.role;
    const { text } = req.body;

    if (!text || !text.trim()) {
      return res
        .status(400)
        .json({ success: false, message: "Message required" });
    }

    // ✅ Find or create chat
    let chat = await Chat.findOne({ user: userId });

    if (!chat) {
      chat = await Chat.create({
        user: userId,
        userRole: userRole,
        userName: req.user.name || "User",
        messages: [],
      });
    }

    // ✅ Format time
    const now = new Date();
    const time = now.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });

    // ✅ Add user message
    chat.messages.push({
      text: text.trim(),
      sender: "user",
      senderRole: userRole,
      time,
    });

    chat.lastMessage = now;
    await chat.save();

    const savedMessage = chat.messages[chat.messages.length - 1];

    // ✅ Auto admin reply (3 sec delay)
    setTimeout(async () => {
      try {
        const replies = [
          "Thank you for your message. We'll get back to you shortly.",
          "Your request has been noted. Our team will respond soon.",
          "Thanks for reaching out! How can we assist you further?",
          "We appreciate your patience. An admin will respond shortly.",
        ];
        const randomReply = replies[Math.floor(Math.random() * replies.length)];

        chat.messages.push({
          text: randomReply,
          sender: "admin",
          time: new Date().toLocaleTimeString("en-US", {
            hour: "2-digit",
            minute: "2-digit",
            hour12: true,
          }),
        });
        await chat.save();
      } catch (err) {
        console.error("Auto reply error:", err);
      }
    }, 3000);

    res.status(201).json({
      success: true,
      data: savedMessage,
    });
  } catch (error) {
    console.error("Send message error:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// =============================================
// ADMIN: Get All Chats (Admin Panel)
// =============================================
const getAllChats = async (req, res) => {
  try {
     console.log("🔍 ADMIN GET ALL CHATS - User:", req.user?.id);
    console.log("🔍 ADMIN GET ALL CHATS - Role:", req.user?.role);
    // ✅ Only admin can see all chats
    if (req.user.role !== "admin") {
      return res.status(403).json({ success: false, message: "Access denied" });
    }

    const chats = await Chat.find()
      .populate("user", "fullName email role")
      .sort({ lastMessage: -1 });

    res.status(200).json({ success: true, data: chats });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// =============================================
// ADMIN: Reply To User
// =============================================
const adminReply = async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(403).json({ success: false, message: "Access denied" });
    }

    const { chatId } = req.params;
    const { text } = req.body;

    if (!text) {
      return res
        .status(400)
        .json({ success: false, message: "Message required" });
    }

    const chat = await Chat.findById(chatId);
    if (!chat) {
      return res
        .status(404)
        .json({ success: false, message: "Chat not found" });
    }

    const time = new Date().toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });

    chat.messages.push({
      text,
      sender: "admin",
      time,
    });

    chat.lastMessage = new Date();
    await chat.save();

    res.status(201).json({
      success: true,
      data: chat.messages[chat.messages.length - 1],
    });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error" });
  }
};

export { getMessages, sendMessage, getAllChats, adminReply };
