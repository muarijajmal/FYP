import mongoose from "mongoose";

const contactFormSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      trim: true,
    },
    email: {
      type: String,
      trim: true,
    },
    subject: {
      type: String,
      trim: true,
    },
    message: {
      type: String,
      trim: true,
    },

    // Status tracking
    status: {
      type: String,
      enum: ["Pending", "Read", "Replied", "Resolved"],
      default: "Pending",
    },

    // Admin response
    adminResponse: {
      type: String,
      default: null,
      trim: true,
    },

    // Timestamps
    repliedAt: {
      type: Date,
      default: null,
    },

    resolvedAt: {
      type: Date,
      default: null,
    },

    // IP Address for security (optional)
    ipAddress: {
      type: String,
      default: null,
    },
  },
  {
    timestamps: true,
  },
);

const ContactForm = mongoose.model("ContactForm", contactFormSchema);

export { ContactForm };
