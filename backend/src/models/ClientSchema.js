import mongoose from "mongoose";

const clientSchema = new mongoose.Schema({
  //personal info
  fullName: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  phone: { type: String, default: "" },
  address: { type: String, default: "" },
  bio: { type: String },

  //support
  subject: {
    type: String,
  },
  message: {
    type: String,
  },
  priority: {
    type: String,
  },

  //change password
  currentPassword: { type: String },
  newPassword: { type: String },
});
