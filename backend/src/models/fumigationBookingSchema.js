// backend/models/FumigationBookingSchema.js
import mongoose from "mongoose";

const fumigationBookingSchema = new mongoose.Schema(
  {
     clientId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "ClientProfile",
      default: null,
    },

    // Service Information
    serviceType: {
      type: String,
      enum: [
        "Cockroach Control",
        "Termite Treatment",
        "Rodent Control",
        "Bed Bug Treatment",
        "Mosquito Control",
        "Commercial Fumigation",
      ],
      required: [true, "Please select a service type"],
    },

    // Property Information
    propertyType: {
      type: String,
      enum: ["Home", "Apartment", "Office", "Commercial"],
      required: [true, "Please select property type"],
    },
    propertySize: {
      type: String,
      required: [true, "Property size is required"],
    },
    numberOfRooms: {
      type: String,
      required: [true, "Number of rooms is required"],
    },
    address: {
      type: String,
      trim: true,
    },

    // Schedule Information
    preferredDate: {
      type: Date,
      required: [true, "Please select a preferred date"],
    },
    preferredTime: {
      type: String,
      enum: [
        "8:00 AM - 10:00 AM",
        "10:00 AM - 12:00 PM",
        "12:00 PM - 2:00 PM",
        "2:00 PM - 4:00 PM",
        "4:00 PM - 6:00 PM",
      ],
      required: [true, "Please select a preferred time"],
    },
    specialInstructions: {
      type: String,
      default: null,
      trim: true,
    },

    // Contact Information
    fullName: {
      type: String,
      required: [true, "Full name is required"],
      trim: true,
    },
    phoneNumber: {
      type: String,
      required: [true, "Phone number is required"],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "Email address is required"],
      trim: true,
      match: [/^\S+@\S+\.\S+$/, "Please enter a valid email address"],
    },

    // Booking Status
    bookingStatus: {
      type: String,
      enum: ["Pending", "Confirmed", "In Progress", "Completed", "Cancelled"],
      default: "Pending",
    },

    // Payment Status (Optional)
    paymentStatus: {
      type: String,
      enum: ["Pending", "Paid", "Refunded"],
      default: "Pending",
    },
    totalAmount: {
      type: Number,
      default: null,
    },

    // Assignment to employee
    assignedTo: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Employee",
      default: null,
    },

    // Booking Date
    bookedAt: {
      type: Date,
      default: Date.now,
    },

    // Admin Notes
    adminNotes: {
      type: String,
      default: null,
    },
  },
  {
    timestamps: true,
  },
);

const FumigationBooking = mongoose.model(
  "FumigationBooking",
  fumigationBookingSchema,
);

export  {FumigationBooking};
