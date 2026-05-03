// models/BookingSchema.js
import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema(
  {
    // Service Information
    service: {
      type: String,
      required: true,
      enum: [
        "Estate Deep Clean",
        "Culinary Hygiene",
        "Sanitary Suite",
        "Upholstery Sync",
        "Corporate Care",
        "Transition Protocol",
      ],
    },

    // Duration Information
    duration: {
      type: String,
      required: true,
      enum: ["d1", "d2", "d3"],
    },

    durationLabel: {
      type: String,
      default: "",
    },

    durationPrice: {
      type: Number,
      default: 0,
    },

    // Provider Information
    provider: {
      type: String,
      required: true,
    },

    providerName: {
      type: String,
      default: "",
    },

    providerRating: {
      type: Number,
      default: 0,
    },

    providerPrice: {
      type: Number,
      default: 0,
    },

    // Date & Time
    date: {
      type: String,
      required: true,
    },

    time: {
      type: String,
      required: true,
      enum: ["09:00", "13:00", "17:00"],
    },

    // Location Information
    address: {
      type: String,
      required: true,
    },

    city: {
      type: String,
      required: true,
    },

    // Contact Information
    phone: {
      type: String,
      required: true,
    },

    // Payment Information
    paymentMethod: {
      type: String,
      required: true,
      enum: ["credit_card", "debit_card", "cash_protocol"],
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
      enum: ["pending", "confirmed", "in_progress", "completed", "cancelled"],
      default: "pending",
    },

    paymentStatus: {
      type: String,
      enum: ["pending", "paid", "failed", "refunded"],
      default: "pending",
    },
  },
  {
    timestamps: true,
  },
);

const CleaningBooking = mongoose.model("cleaningBooking", bookingSchema);
export { CleaningBooking };
