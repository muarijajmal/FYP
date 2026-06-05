// backend/controllers/EmployeeJobApplicationController.js

import { EmployeeJobApplication } from "../models/EmployeeJobApplySchema.js";

// ============ CREATE APPLICATION (POST) ============
const createJobApplication = async (req, res) => {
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
    });

    if (existingApplication) {
      return res.status(400).json({
        success: false,
        message: "You have already applied for this job.",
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
      data: newApplication,
    });
  } catch (error) {
    console.error("❌ Error in createJobApplication:", error);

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

// ============ GET ALL APPLICATIONS (for logged in employee) ============
const getMyApplications = async (req, res) => {
  try {
    console.log("=== GET MY APPLICATIONS ===");
    console.log("req.user:", req.user);
    console.log("req.user.email:", req.user.email);
    const employeeId = req.user?.id;
   

    console.log("📋 Fetching applications for employee:",req.user.email);

    if (!employeeId) {
      return res.status(401).json({
        success: false,
        message: "User not authenticated",
      });
    }

    let applications = [];

    // Search by email
    if (employeeId ) {
      applications = await EmployeeJobApplication.find({
       user: req.user.email,
      }).sort({ createdAt: -1 });
    }
    // Search by employee code
    else if (req.user?.employeecode) {
      applications = await EmployeeJobApplication.find({
        employeecode: req.user.employeecode,
      }).sort({ createdAt: -1 });
    }

    console.log(`📋 Found ${applications.length} applications`);

    res.status(200).json({
      success: true,
      count: applications.length,
      data: applications,
    });
  } catch (error) {
    console.error("❌ Error in getMyApplications:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};

// ============ GET SINGLE APPLICATION BY ID ============
const getApplicationById = async (req, res) => {
  try {
    const { id } = req.params;
    const employeeEmail = req.user?.email;
    const employeecode = req.user?.employeecode;

    const application = await EmployeeJobApplication.findById(id);

    if (!application) {
      return res.status(404).json({
        success: false,
        message: "Application not found",
      });
    }

    // Check if application belongs to this employee
    if (application.email !== employeeEmail) {
      return res.status(403).json({
        success: false,
        message: "You are not authorized to view this application",
      });
    }

    res.status(200).json({
      success: true,
      data: application,
    });
  } catch (error) {
    console.error("❌ Error in getApplicationById:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};

// ============ UPDATE APPLICATION (Employee can update their application) ============
const updateApplication = async (req, res) => {
  try {
    const { id } = req.params;
    const employeeEmail = req.user?.email;

    const allowedUpdates = [
      "fullName",
      "phone",
      "experience",
      "skills",
      "coverMessage",
    ];

    // Filter only allowed fields
    const updates = {};
    for (let key of allowedUpdates) {
      if (req.body[key] !== undefined) {
        updates[key] = req.body[key];
      }
    }

    // Find application and check ownership
    const application = await EmployeeJobApplication.findById(id);

    if (!application) {
      return res.status(404).json({
        success: false,
        message: "Application not found",
      });
    }

    // Check if application belongs to this employee
    if (application.email !== employeeEmail) {
      return res.status(403).json({
        success: false,
        message: "You are not authorized to update this application",
      });
    }

    // Don't allow update if application is already Approved or Rejected
    if (
      application.applicationStatus === "Approved" ||
      application.applicationStatus === "Rejected"
    ) {
      return res.status(400).json({
        success: false,
        message: `Cannot update a ${application.applicationStatus} application`,
      });
    }

    const updatedApplication = await EmployeeJobApplication.findByIdAndUpdate(
      id,
      updates,
      { new: true, runValidators: true },
    );

    res.status(200).json({
      success: true,
      message: "Application updated successfully",
      data: updatedApplication,
    });
  } catch (error) {
    console.error("❌ Error in updateApplication:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};

// ============ UPDATE APPLICATION STATUS (Admin only) ============
const updateApplicationStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    const userRole = req.user?.role;

    // Only admin can update status
    if (userRole !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Only admin can update application status",
      });
    }

    const allowedStatuses = [
      "Pending",
      "Under Review",
      "Shortlisted",
      "Rejected",
      "Approved",
    ];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid status value",
      });
    }

    const application = await EmployeeJobApplication.findById(id);

    if (!application) {
      return res.status(404).json({
        success: false,
        message: "Application not found",
      });
    }

    const updatedApplication = await EmployeeJobApplication.findByIdAndUpdate(
      id,
      {
        applicationStatus: status,
        reviewedAt: new Date(),
        reviewedBy: req.user?.id,
      },
      { new: true },
    );

    res.status(200).json({
      success: true,
      message: `Application status updated to ${status}`,
      data: updatedApplication,
    });
  } catch (error) {
    console.error("❌ Error in updateApplicationStatus:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};

// ============ DELETE APPLICATION (Employee can delete their pending application) ============
const deleteApplication = async (req, res) => {
  try {
    const { id } = req.params;
    const employeeEmail = req.user?.email;
    const userRole = req.user?.role;

    const application = await EmployeeJobApplication.findById(id);

    if (!application) {
      return res.status(404).json({
        success: false,
        message: "Application not found",
      });
    }

    // Check authorization
    const isOwner = application.email === employeeEmail;
    const isAdmin = userRole === "admin";

    if (!isOwner && !isAdmin) {
      return res.status(403).json({
        success: false,
        message: "You are not authorized to delete this application",
      });
    }

    // Employees can only delete pending applications
    if (!isAdmin && application.applicationStatus !== "Pending") {
      return res.status(400).json({
        success: false,
        message: "You can only delete pending applications",
      });
    }

    await EmployeeJobApplication.findByIdAndDelete(id);

    res.status(200).json({
      success: true,
      message: "Application deleted successfully",
    });
  } catch (error) {
    console.error("❌ Error in deleteApplication:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};

// ============ GET ALL APPLICATIONS (Admin only) ============
const getAllApplications = async (req, res) => {
  try {
    const userRole = req.user?.role;

    if (userRole !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Only admin can view all applications",
      });
    }

    const { status, jobCategory, page = 1, limit = 20 } = req.query;

    let query = {};

    if (status) query.applicationStatus = status;
    if (jobCategory) query.jobCategory = jobCategory;

    const skip = (page - 1) * limit;

    const applications = await EmployeeJobApplication.find(query)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await EmployeeJobApplication.countDocuments(query);

    res.status(200).json({
      success: true,
      count: applications.length,
      total: total,
      page: parseInt(page),
      totalPages: Math.ceil(total / limit),
      data: applications,
    });
  } catch (error) {
    console.error("❌ Error in getAllApplications:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};

export {
  createJobApplication,
  getMyApplications,
  getApplicationById,
  updateApplication,
  updateApplicationStatus,
  deleteApplication,
  getAllApplications,
};
