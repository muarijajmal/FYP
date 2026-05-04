// models/MaidBookingSchema.js
import mongoose from "mongoose";

const maidBookingSchema = new mongoose.Schema(
  {
    // Service Role Information
    serviceType: {
      type: String,
      required: true,
      enum: ["general", "cooking", "nanny", "expert", "elder"],
    },

    serviceTypeLabel: {
      type: String,
      default: "",
    },

    // Tenure Package Information
    tenure: {
      type: String,
      required: true,
      enum: ["daily", "weekly", "monthly"],
    },

    tenureLabel: {
      type: String,
      default: "",
    },

    tenurePrice: {
      type: Number,
      default: 0,
    },

    // Maid/Professional Information
    maidId: {
      type: String,
      required: true,
    },

    maidName: {
      type: String,
      default: "",
    },

    maidRating: {
      type: Number,
      default: 0,
    },

    maidExperience: {
      type: String,
      default: "",
    },

    // Location Information
    colony: {
      type: String,
      required: true,
    },

    houseNumber: {
      type: String,
      required: true,
    },

    nearbyIdentifier: {
      type: String,
      required: true,
    },

    // Schedule Information
    startDate: {
      type: String,
      required: true,
    },

    preferredTime: {
      type: String,
      required: true,
      enum: ["morning", "afternoon", "evening", "full-day"],
    },

    // Contact Information
    phone: {
      type: String,
      required: true,
      match: /^[0-9]{11}$/, // Pakistani phone number format (11 digits)
    },

    // Payment Information
    paymentMethod: {
      type: String,
      required: true,
      enum: ["jazzcash", "easypaisa", "cash_protocol"],
    },

    // Additional Information
    specialInstructions: {
      type: String,
      default: "",
    },

    // System Generated Fields
    bookingRef: {
      type: String,
      unique: true,
    },

    totalAmount: {
      type: Number,
      default: 0,
    },

    status: {
      type: String,
      enum: ["pending", "confirmed", "assigned", "active", "completed", "cancelled"],
      default: "pending",
    },

    paymentStatus: {
      type: String,
      enum: ["pending", "paid", "failed", "refunded"],
      default: "pending",
    },

    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },

    },
  {
    timestamps: true,
  }
);


const MaidBooking = mongoose.model("MaidBooking", maidBookingSchema);
export { MaidBooking };