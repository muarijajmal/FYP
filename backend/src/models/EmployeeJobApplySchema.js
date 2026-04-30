import mongoose from "mongoose";

const EmployeeJobApplySchema = new mongoose.Schema(
  {
    // Job Information
    jobId: {
      type: Number,
      required: [true, "Job ID is required"],
    },
    jobTitle: {
      type: String,
      required: [true, "Job title is required"],
      trim: true,
    },
    jobCategory: {
      type: String,
      enum: [
        "cleaning",
        "fumigation",
        "cooking",
        "laundry",
        "babysitting",
        "elderly-care",
        "other-services",
      ],
      required: [true, "Job category is required"],
    },

    // Personal Information
    fullName: {
      type: String,
      required: [true, "Full name is required"],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      trim: true,
    },
    phone: {
      type: String,
      required: [true, "Phone number is required"],
      trim: true,
    },

    // Experience & Skills
    experience: {
      type: String,
      enum: ["0-1", "1-3", "3-5", "5-10", "10+"],
      required: [true, "Please select your experience level"],
    },
    skills: {
      type: String,
      required: [true, "Please list your relevant skills"],
      trim: true,
    },
    coverMessage: {
      type: String,
      required: [true, "Cover message is required"],
      trim: true,
    },

    // Employee Code
    employeecode: {
      type: String,
      required: [true, "Employee code is required"],
    },

    // Resume/CV
    resumeUrl: {
      type: String,
      required: false,
      default: null,
    },
    resumeFileName: {
      type: String,
      default: null,
    },
    resumeFileSize: {
      type: Number,
      default: null,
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

const EmployeeJobApplication = mongoose.model(
  "EmployeeJobApplications",
  EmployeeJobApplySchema,
);

export { EmployeeJobApplication };
