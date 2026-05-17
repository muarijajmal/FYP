import mongoose from "mongoose";

// Employee Profile Schema
const employeeProfileSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Signup",
      required: true,
      unique: true,
    },
    fullName: {
      type: String,
      required: [true, "Full name is required"],
    },
    dob: {
      type: String,
    },
    profileImage: {
      type: String,
      default: "/serviesphoto/male1.jpg",
    },
    cnic: {
      type: String,
      required: [true, "CNIC is required"],
    },
    address: {
      type: String,
      required: [true, "Address is required"],
    },
    phone: {
      type: String,
    },
    email: {
      type: String,
      required: [true, "Email is required"],
    },
    emergency: {
      type: String,
    },
    bio: {
      type: String,
      required: [true, "Bio is required"],
    },
    category: {
      type: String,
      required: [true, "Service category is required"],
    },
    experience: {
      type: String,
      required: [true, "Experience is required"],
    },
    area: {
      type: String,
      required: [true, "Service area is required"],
    },
    charges: {
      type: String,
      required: [true, "Charges are required"],
    },
    skills: {
      type: [String],
      default: [],
    },
    status: {
      type: String,
      enum: ["available", "busy", "offline"],
      default: "available",
    },
    // Stats (computed from jobs)
    completedJobs: { type: Number, default: 0 },
    totalEarnings: { type: Number, default: 0 },
    // Rating (computed from reviews)
    rating: { type: Number, default: 0 },
    totalReviews: { type: Number, default: 0 },
  },
  {
    timestamps: true,
  },
);

// Employee Rating Schema
const employeeRatingSchema = new mongoose.Schema(
  {
    employeeId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "EmployeeProfile",
      required: true,
    },
    average: {
      type: Number,
      default: 4.9,
    },
    total: {
      type: Number,
      default: 156,
    },
    breakdown: [
      {
        stars: Number,
        count: Number,
        percentage: Number,
      },
    ],
  },
  {
    timestamps: true,
  },
);

// Reviews Schema
const reviewSchema = new mongoose.Schema(
  {
    employeeId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "EmployeeProfile",
      required: true,
    },
    customer: {
      type: String,
      required: true,
    },
    rating: {
      type: Number,
      required: true,
      min: 1,
      max: 5,
    },
    date: {
      type: String,
      required: true,
    },
    comment: {
      type: String,
      required: true,
    },
    service: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

// Job Schema
const jobSchema = new mongoose.Schema(
  {
    employee: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "EmployeeProfile",
      required: true,
    },
    title: {
      type: String,
      required: true,
    },
    client: {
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
    payment: {
      type: Number,
      required: true,
    },
    status: {
      type: String,
      enum: ["Pending", "Confirmed", "Completed", "Cancelled"],
      default: "Pending",
    },
    description: {
      type: String,
    },
    rating: {
      type: Number,
      min: 1,
      max: 5,
    },
  },
  {
    timestamps: true,
  },
);

// Payment/Earnings Schema
const paymentSchema = new mongoose.Schema(
  {
    employeeId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "EmployeeProfile",
      required: true,
    },
    total: {
      type: Number,
      default: 0,
    },
    thisMonth: {
      type: Number,
      default: 0,
    },
    pending: {
      type: Number,
      default: 0,
    },
    available: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  },
);

// Transaction Schema
const transactionSchema = new mongoose.Schema(
  {
    employeeId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "EmployeeProfile",
      required: true,
    },
    date: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    amount: {
      type: Number,
      required: true,
    },
    status: {
      type: String,
      enum: ["Completed", "Pending", "Failed"],
      default: "Pending",
    },
  },
  {
    timestamps: true,
  },
);

// Bank Details Schema
const walletDetailsSchema = new mongoose.Schema(
  {
    employeeId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "EmployeeProfile",
      required: true,
      unique: true,
    },
    walletType: {
      type: String,
      enum: ["jazzcash", "easypaisa"],
      required: true,
    },
    accountName: {
      type: String,
      required: true,
    },
    phoneNumber: {
      type: String,
      required: true,
    },
    cnic: {
      type: String,
      required: true,
    },
  },
  { timestamps: true },
);


// Create all models
const EmployeeProfile = mongoose.model(
  "EmployeeProfile",
  employeeProfileSchema,
);
const EmployeeRating = mongoose.model("EmployeeRating", employeeRatingSchema);
const Review = mongoose.model("Review", reviewSchema);
const Job = mongoose.model("Job", jobSchema);
const WalletDetails = mongoose.model("WalletDetails", walletDetailsSchema);
const Payment = mongoose.model("Payment", paymentSchema);
const Transaction = mongoose.model("Transaction", transactionSchema);


export {
  EmployeeProfile,
  EmployeeRating,
  Review,
  Job,
  Payment,
  Transaction,
 
  WalletDetails,
};
