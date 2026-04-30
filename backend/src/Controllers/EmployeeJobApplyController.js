// backend/controllers/EmployeeJobApplicationController.js

import { EmployeeJobApplication } from "../models/EmployeeJobApplySchema.js";

const EmployeeJobApplicationController = async (req, res) => {
  try {
    const {
      jobId,
      jobTitle,
      jobCategory,
      fullName,
      email,
      phone,
      experience,
      skills,
      coverMessage,
      employeecode,
    } = req.body;

    console.log("📥 Job Application Received:", {
      jobId,
      email,
      fullName,
      employeecode,
    });

    // ✅ Check if already applied for same job
    const existingApplication = await EmployeeJobApplication.findOne({
      jobId: jobId,
      email: email,
      employeecode: employeecode,
    });

    if (existingApplication) {
      return res.status(400).json({
        success: false,
        message: "You have already applied for this job. Request is pending.",
      });
    }

    // ✅ Check if employee code exists (optional validation)
    if (employeecode !== employeecode) {
      return res.status(400).json({
        success: false,
        message: "Invalid employee code. Please enter valid code.",
      });
    }

    // ✅ Create new application
    const newApplication = await EmployeeJobApplication.create({
      jobId: jobId,
      jobTitle: jobTitle,
      jobCategory: jobCategory,
      fullName: fullName,
      email: email,
      phone: phone,
      experience: experience,
      skills: skills,
      coverMessage: coverMessage,
      employeecode: employeecode,
      applicationStatus: "Pending",
      appliedAt: new Date(),
    });

    console.log("✅ Application saved! ID:", newApplication._id);

    res.status(201).json({
      success: true,
      message: "Application submitted successfully",
      data: {
        id: newApplication._id,
        jobTitle: newApplication.jobTitle,
        fullName: newApplication.fullName,
        applicationStatus: newApplication.applicationStatus,
      },
    });
  } catch (error) {
    console.error("❌ Error in submitApplication:", error);

    // Handle duplicate key error
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: "You have already applied for this job",
      });
    }

    res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};

export { EmployeeJobApplicationController };
