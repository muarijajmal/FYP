// backend/models/subcomponents/SignupSchema.js
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
// Define the signup schema based on your frontend validation
const signupSchema = new mongoose.Schema(
  {
    role: {
      type: String,
      enum: ["client", "seller", "employee",  "admin"],
      default: "client",
    },
    fullName: {
      type: String,
      trim: true,
    },
    email: {
      type: String,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
    },
    fatherHusbandName: {
      type: String,
      trim: true,
    },
    cnic: {
      type: String,
      trim: true,
    },
    currentAddress: {
      type: String,
      trim: true,
    },
    permanentAddress: {
      type: String,
      trim: true,
    },
    phone: {
      type: String,
      trim: true,
    },
    emphone: {
      type: String,
      trim: true,
    },
    cnicPhotoFront: {
      type: String,
      default: null,
    },
    photo: {
      type: String,
      default: null,
    },
    diseases: {
      type: String,
      trim: true,
    },
    storeName: {
      type: String,
      trim: true,
    },
    criminalRecord: {
      type: String,
      trim: true,
    },
    storeDescription: {
      type: String,
      trim: true,
    },
    skills: {
      type: String,
      trim: true,
    },
    resumeUrl: {
      type: String,
      default: null,
    },
  },
  {
    timestamps: true,
  },
);

signupSchema.methods.comparePassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

// Create and export the model
const Signup = mongoose.model("Signup", signupSchema);
export { Signup };
