import mongoose from "mongoose";

const clientProfileSchema = new mongoose.Schema(
  {
    //personal info
    fullName: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String },
    address: { type: String, default: "" },
    bio: { type: String },
    profileImage: { type: String, default: "" },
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
  id: { type: String, required: true },
  name: { type: String, required: true },
  price: { type: Number, required: true },
  quantity: { type: Number, required: true, min: 1 },
  image: { type: String },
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
    // Customer Info
    fullName: { type: String, required: true },
    phone: { type: String, required: true },
    email: { type: String },
    address: { type: String, required: true },
    city: { type: String, required: true },
    postalCode: { type: String },
    deliveryWindow: {
      type: String,
      enum: ["anytime", "morning", "afternoon", "evening"],
      default: "anytime",
    },

    // Gift Options
    isGift: { type: Boolean, default: false },
    giftMessage: { type: String, default: "" },

    // Payment & Pricing
    paymentMethod: { type: String, enum: ["cod"], default: "cod" },
    subtotal: { type: Number, required: true },
    deliveryCharges: { type: Number, default: 0 },
    total: { type: Number, required: true },

    // Order Items
    items: [orderItemSchema],

    // Status
    status: {
      type: String,
      enum: ["Processing", "Shipped", "Delivered", "Cancelled"],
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
  ClientSavedItems,
  Notification,
  SupportTicket,
  OverviewStats,
};
