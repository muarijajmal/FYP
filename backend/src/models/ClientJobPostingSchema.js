// backend/models/JobPostingSchema.js
import mongoose from "mongoose";

const jobPostingSchema = new mongoose.Schema(
  {
    // Basic Job Information
    jobTitle: {
      type: String,
      trim: true,
    },
    serviceType: {
      type: String,
      enum: [
        "House Cleaning",
        "Cooking",
        "Babysitting",
        "Elderly Care",
        "Driver",
        "Laundry",
      ],
      trim: true,
    },
    description: {
      type: String,
      trim: true,
    },

    // Location Details
    city: {
      type: String,

      trim: true,
    },
    area: {
      type: String,

      trim: true,
    },
    fullAddress: {
      type: String,

      trim: true,
    },

    // Work Requirements
    workType: {
      type: String,
      enum: ["Full-Time", "Part-Time"],
    },
    livePreference: {
      type: String,
      enum: ["Live-In", "Live-Out"],
    },
    workingDays: {
      type: [String],
    },
    workingHours: {
      type: String,
      trim: true,
    },
    startDate: {
      type: Date,
    },
    genderPreference: {
      type: String,
      enum: ["", "Male", "Female", "No Preference"],
      default: "No Preference",

      trim: true,
    },
    experienceRequired: {
      type: Number,

      default: 0,
    },
    languageRequirement: {
      type: String,
      default: null,
      trim: true,
    },

    // Salary & Payment Details
    salaryType: {
      type: String,
      enum: ["Fixed", "Negotiable"],
    },
    salaryBasis: {
      type: String,
      enum: ["Monthly", "Daily"],
    },
    salaryAmount: {
      type: Number,
    },
    overtimePolicy: {
      type: String,
      default: null,
      trim: true,
    },

    // Additional Information
    specialInstructions: {
      type: String,
      default: null,
      trim: true,
    },
    urgentHiring: {
      type: Boolean,
      default: false,
    },

    // Job Status
    jobStatus: {
      type: String,
      enum: ["Open", "In Review", "Filled", "Expired", "Cancelled"],
      default: "Open",
    },

    // Client Information (if user is logged in)
    clientId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Signup",
    },
    clientEmail: {
      type: String,
      trim: true,
    },
    clientName: {
      type: String,
      required: false,
      trim: true,
    },

    // Applications received
    applications: [
      {
        applicantId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "CandidateForm",
        },
        applicantName: String,
        applicantEmail: String,

        status: {
          type: String,
          enum: ["Pending", "Shortlisted", "Rejected", "Hired"],
          default: "Pending",
        },
      },
    ],

    // View Count
    viewCount: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  },
);

const JobPosting = mongoose.model("JobPosting", jobPostingSchema);

export { JobPosting };
