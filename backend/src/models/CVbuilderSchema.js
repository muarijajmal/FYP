// schema.js
import mongoose from "mongoose";

const createCVSchema = () => {
  // Personal Information Sub-schema
  const personalInfoSchema = new mongoose.Schema(
    {
      fullName: {
        type: String,
        required: [true, "Full name is required"],
      },
      email: {
        type: String,
        required: [true, "Email is required"],
      },
      phone: {
        type: String,
        required: [true, "Phone number is required"],
      },
      address: { type: String, default: "" },
      summary: {
        type: String,
        required: [true, "Professional summary is required"],
      },
    },
    { _id: false },
  );

  // Experience Sub-schema
  const experienceSchema = new mongoose.Schema(
    {
      title: {
        type: String,
      },
      company: {
        type: String,
      },
      startDate: { type: String, required: [true, "Start date is required"] },
      endDate: { type: String, default: "" },
      description: {
        type: String,
      },
    },
    { timestamps: true },
  );

  // Education Sub-schema
  const educationSchema = new mongoose.Schema(
    {
      degree: {
        type: String,
      },
      school: {
        type: String,
      },
      year: {
        type: String,
      },
    },
    { timestamps: true },
  );

  // Certification Sub-schema
  const certificationSchema = new mongoose.Schema(
    {
      name: {
        type: String,
        required: [true, "Certification name is required"],
      },
      issuer: { type: String, default: "" },
    },
    { timestamps: true },
  );

  // Main CV Schema
  const cvSchema = new mongoose.Schema(
    {
      user: {
        type: mongoose.Schema.Types.ObjectId,
      },
      templateId: { type: Number, required: true, default: 1 },
      personalInfo: { type: personalInfoSchema },
      experience: [experienceSchema],
      education: [educationSchema],
      skills: {
        type: String,
        required: [true, "Skills are required"],
      },
      certifications: [certificationSchema],
      status: {
        type: String,
        enum: ["draft", "submitted", "archived"],
        default: "draft",
      },
      viewCount: { type: Number, default: 0 },
      downloadCount: { type: Number, default: 0 },
    },
    {
      timestamps: true,
    },
  );

  // Validation: Ensure at least one experience or education
  cvSchema.pre("validate", function (next) {
    if (this.experience.length === 0 && this.education.length === 0) {
      next(
        new Error("CV must have at least one experience or education entry"),
      );
    } else {
      next();
    }
  });

  return mongoose.model("CV", cvSchema);
};

// Export the function
export { createCVSchema };
