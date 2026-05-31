// backend/models/subcomponents/SignupSchema.js
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
// Define the signup schema based on your frontend validation
const signupSchema = new mongoose.Schema(
  {
    role: {
      type: String,
      enum: ["client", "seller", "employee", "candidate" , "admin"],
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

    storeName: {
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
