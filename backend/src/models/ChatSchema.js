import mongoose from "mongoose";

const messageSchema = new mongoose.Schema({
  text: { type: String, required: true },
  sender: { type: String, required: true }, // "user" ya "admin"
  senderRole: { type: String }, // "employee", "seller", "client"
  time: { type: String },
}, { timestamps: true });

const chatSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Signup",
    required: true,
    unique: true, // ✅ Har user ki ek chat
  },
  userRole: {
    type: String,
    enum: ["employee", "seller", "client", "admin"],
    required: true,
  },
  userName: { type: String },
  messages: [messageSchema],
  lastMessage: { type: Date },
  isActive: { type: Boolean, default: true },
}, { timestamps: true });

const Chat = mongoose.model("Chat", chatSchema);
export { Chat };