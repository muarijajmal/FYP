import mongoose from "mongoose";

const adminServiceSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Service name is required"],
      minlength: [4, "Service name must be at least 4 characters"],
      trim: true,
      unique: true,
    },
    category: {
      type: String,
      required: [true, "Category is required"],
      enum: [
        "Cleaning",
        "Cooking",
        "Caretaking",
        "Transport",
        "Gardening",
        "Repair",
        "Renovation",
        "Security",
      ],
      trim: true,
    },
    price: {
      type: String,
      required: [true, "Price is required"],
      trim: true,
    },
    status: {
      type: String,
      enum: ["active", "inactive"],
      default: "active",
    },
    bookings: {
      type: Number,
      default: 0,
    },
    rating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5,
    },
    description: {
      type: String,
      default: null,
      trim: true,
    },
  },
  {
    timestamps: true,
  },
);

const jobSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Job title is required"],
      trim: true,
      minlength: [3, "Job title must be at least 3 characters"],
    },
    employer: {
      type: String,
      required: [true, "Employer name is required"],
      trim: true,
    },
    city: {
      type: String,
      required: [true, "City is required"],
      trim: true,
    },
    salary: {
      type: String,
      required: [true, "Salary is required"],
      trim: true,
    },
    type: {
      type: String,
      enum: ["Full-time", "Part-time", "Contract"],
      required: true,
      default: "Full-time",
    },
    category: {
      type: String,
      required: [true, "Category is required"],
      enum: [
        "Cooking",
        "Transport",
        "Cleaning",
        "Childcare",
        "Gardening",
        "Security",
        "Technical",
      ],
      default: "Cleaning",
    },
    status: {
      type: String,
      enum: ["pending", "active", "closed", "rejected"],
      default: "pending",
    },
    applicants: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  },
);

const AdminService = mongoose.model("AdminService", adminServiceSchema);
const AdminJob = mongoose.model("JobAdmin", jobSchema);

export { AdminService, AdminJob };
