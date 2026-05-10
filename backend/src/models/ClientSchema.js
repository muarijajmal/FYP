import mongoose from "mongoose";

const clientProfileSchema = new mongoose.Schema(
  {
    //personal info
    fullName: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String },
    address: { type: String, default: "" },
    bio: { type: String },
  },
  {
    timestamps: true,
  },
);

// Cart Schema
const cartItemSchema = new mongoose.Schema({
  id: {
    type: String,
    required: true,
  },
  name: {
    type: String,
    required: true,
  },
  price: {
    type: String,
    required: true,
  },
  img: {
    type: String,
    required: true,
  },
  quantity: {
    type: Number,
    required: true,
    min: 1,
    default: 1,
  },
});

const clientCartSchema = new mongoose.Schema(
  {
    clientId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "ClientProfile",
      required: true,
    },
    items: [cartItemSchema],
  },
  {
    timestamps: true,
  },
);

// Orders Schema
const orderItemSchema = new mongoose.Schema({
  name: String,
  price: String,
  quantity: Number,
});

const orderSchema = new mongoose.Schema(
  {
    orderId: {
      type: String,
      required: true,
      unique: true,
    },
    clientId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "ClientProfile",
      required: true,
    },
    date: {
      type: String,
      required: true,
    },
    items: {
      type: Number,
      required: true,
    },
    total: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      enum: ["Processing", "Shipped", "Delivered"],
      default: "Processing",
    },
  },
  {
    timestamps: true,
  },
);

// Bookings Schema
const bookingSchema = new mongoose.Schema(
  {
    clientId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "ClientProfile",
      required: true,
    },
    service: {
      type: String,
      required: true,
    },
    provider: {
      type: String,
      required: true,
    },
    date: {
      type: String,
      required: true,
    },
    time: {
      type: String,
      required: true,
    },
    location: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      enum: ["Pending", "Confirmed", "Completed", "Cancelled"],
      default: "Pending",
    },
  },
  {
    timestamps: true,
  },
);

// Messages Schema (Chat)
const messageSchema = new mongoose.Schema({
  chatId: {
    type: String,
    required: true,
  },
  text: {
    type: String,
    required: true,
  },
  sender: {
    type: String,
    enum: ["admin", "employee"],
    required: true,
  },
  time: {
    type: String,
    required: true,
  },
  timestamp: {
    type: Date,
    default: Date.now,
  },
});

const chatSchema = new mongoose.Schema(
  {
    clientId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "ClientProfile",
      required: true,
    },
    messages: [messageSchema],
  },
  {
    timestamps: true,
  },
);

// Saved Items Schema
const savedItemSchema = new mongoose.Schema({
  id: {
    type: Number,
    required: true,
  },
  name: {
    type: String,
    required: true,
  },
  price: {
    type: String,
    required: true,
  },
  rating: {
    type: Number,
    required: true,
    min: 0,
    max: 5,
  },
  img: {
    type: String,
    required: true,
  },
});

const clientSavedItemsSchema = new mongoose.Schema(
  {
    clientId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "ClientProfile",
      required: true,
    },
    items: [savedItemSchema],
  },
  {
    timestamps: true,
  },
);

// Notifications Schema
const notificationSchema = new mongoose.Schema(
  {
    clientId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "ClientProfile",
      required: true,
    },
    id: {
      type: Number,
      required: true,
    },
    type: {
      type: String,
      enum: ["booking", "order", "info"],
      required: true,
    },
    title: {
      type: String,
      required: true,
    },
    time: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

// Support Tickets Schema
const supportTicketSchema = new mongoose.Schema(
  {
    clientId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "ClientProfile",
      required: true,
    },
    subject: {
      type: String,
      required: true,
      minlength: [5, "Subject too short"],
    },
    message: {
      type: String,
      required: true,
      minlength: [20, "Please provide more details"],
    },
    priority: {
      type: String,
      enum: ["low", "medium", "high"],
      default: "low",
    },
    status: {
      type: String,
      enum: ["open", "in-progress", "resolved", "closed"],
      default: "open",
    },
    adminResponse: {
      type: String,
      default: null,
    },
  },
  {
    timestamps: true,
  },
);

// Overview Stats Schema (for dashboard stats)
const overviewStatsSchema = new mongoose.Schema(
  {
    clientId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "ClientProfile",
      required: true,
      unique: true,
    },
    activeServices: {
      type: Number,
      default: 0,
    },
    marketplaceOrders: {
      type: Number,
      default: 0,
    },
    savedProviders: {
      type: Number,
      default: 0,
    },
    recentBookings: [
      {
        serviceName: String,
        provider: String,
        date: String,
        time: String,
        status: String,
        icon: String,
      },
    ],
    recentOrders: [
      {
        orderId: String,
        productName: String,
        status: String,
        date: String,
      },
    ],
  },
  {
    timestamps: true,
  },
);

const ClientProfile = mongoose.model("ClientProfile", clientProfileSchema);
const ClientCart = mongoose.model("ClientCart", clientCartSchema);
const Orders = mongoose.model("Order", orderSchema);
const Booking = mongoose.model("Booking", bookingSchema);
const Chat = mongoose.model("Chat", chatSchema);
const ClientSavedItems = mongoose.model(
  "ClientSavedItems",
  clientSavedItemsSchema,
);
const Notification = mongoose.model("Notification", notificationSchema);
const SupportTicket = mongoose.model("SupportTicket", supportTicketSchema);
const OverviewStats = mongoose.model("OverviewStats", overviewStatsSchema);

export {
  ClientProfile,
  ClientCart,
  Orders,
  Booking,
  Chat,
  ClientSavedItems,
  Notification,
  SupportTicket,
  OverviewStats,
};
