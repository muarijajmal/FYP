// backend/models/CandidateFormSchema.js
import mongoose from "mongoose";

const CandidateFormSchema = new mongoose.Schema(
  {
    // Personal Info
    fullName: {
      type: String,
      trim: true,
    },
    fatherName: {
      type: String,
      trim: true,
    },
    email: {
      type: String,
      trim: true,
    },
    cnic: {
      type: String,
      unique: true,
      trim: true,
    },
    cnicphoto: {
      type: String, // Store file path or URL
      default: null,
    },
    phone: {
      type: String,
    },
    emphone: {
      type: String,
    },
    currentaddress: {
      type: String,
      trim: true,
    },
    parmenentaddress: {
      type: String,
      trim: true,
    },
    photo: {
      type: String, // Store file path or URL
      default: null,
    },

    // Service Details
    services: {
      type: [String],
    },
    skills: {
      type: String,
      trim: true,
    },
    certification: {
      type: String,
      default: null,
      trim: true,
    },
    experience: {
      type: Number,
      default: 0,
    },
    languages: {
      type: String,

      trim: true,
    },
    preferredArea: {
      type: String,
      trim: true,
    },
    additionalInfo: {
      type: String,
      default: null,
      trim: true,
    },

    // Availability & Salary
    workType: {
      type: String,
      enum: ["Full-Time", "Part-Time"],
    },
    livePreference: {
      type: String,
    },
    availableDays: {
      type: [String],
    },
    timeSlot: {
      type: String,
      trim: true,
    },
    customTime: {
      type: String,
      default: null,
      trim: true,
    },
    expectedSalary: {
      type: Number,
    },
    salaryType: {
      type: String,
      enum: ["Monthly", "Daily", "Hourly"],
    },
    willingToTravel: {
      type: Boolean,
      default: false,
    },

    // Bank & Trust
    paymentMethod: {
      type: String,
      trim: true,
    },
    bankName: {
      type: String,
      trim: true,
    },
    accountHolder: {
      type: String,
      trim: true,
    },
    accountNumber: {
      type: String,
      trim: true,
    },
    iban: {
      type: String,
      default: null,
      trim: true,
    },
    branchCode: {
      type: String,
      default: null,
      trim: true,
    },
    criminalRecord: {
      type: String,
      enum: ["Yes", "No"],
    },
    criminalExplanation: {
      type: String,
      default: null,
      trim: true,
    },
    healthCondition: {
      type: String,
      default: null,
      trim: true,
    },
    policeVerification: {
      type: String, // Store file path or URL
      default: null,
    },
    agreePlatformRules: {
      type: Boolean,
    },

    // Application Status
    applicationStatus: {
      type: String,
      enum: ["Pending", "Under Review", "Shortlisted", "Rejected", "Approved"],
      default: "Pending",
    },
  },
  {
    timestamps: true,
  },
);

const CandidateForm = mongoose.model("CandidateForm", candidateFormSchema);

export { CandidateForm };
