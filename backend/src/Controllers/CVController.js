import { createCVSchema } from "../models/CVbuilderSchema.js";


const createCV = async (req , res) => {
    try {
    const {
      // Template Selection
      templateId,

      // Personal Information
      personalInfo: {
        fullName,
        email,
        phone,
        address,
        summary
      } = {},

      // Experience Array
      experience,

      // Education Array
      education,

      // Skills
      skills,

      // Certifications Array
      certifications,

      // User ID (if authenticated)
      userId,

      // Status
      status
    } = req.body;

    console.log("CV Data received from frontend:", req.body);

    // Check if CV already exists for this user (optional)
    if (userId) {
      const existingCV = await createCVSchema.findOne({ 
        user: userId,
        'personalInfo.email': email 
      });

      if (existingCV) {
        return res.status(400).json({
          success: false,
          message: "CV already exists for this user with this email",
        });
      }
    }

    // Create new CV
    const newCV = await createCVSchema.create({
      // Template
      templateId: templateId || 1,

      // Personal Information
      personalInfo: {
        fullName: fullName || "",
        email: email || "",
        phone: phone || "",
        address: address || "",
        summary: summary || ""
      },

      // Experience Array
      experience: experience || [],

      // Education Array
      education: education || [],

      // Skills
      skills: skills || "",

      // Certifications Array
      certifications: certifications || [],

      // User Reference
      user: userId || null,

      // Status
      status: status || "submitted",

      // Metadata
      viewCount: 0,
      downloadCount: 0,
      submittedAt: new Date()
    });

    // Send success response
    res.status(201).json({
      success: true,
      message: "CV created successfully",
      data: newCV
    });

  } catch (error) {
    console.error("CV Creation Error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
}


const getUserCVs = async (req, res) => {
  try {
    const { userId } = req.params;

    const cvs = await createCVSchema.find({ user: userId }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: cvs.length,
      data: cvs
    });

  } catch (error) {
    console.error("Get User CVs Error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};

// Get single CV by ID
const getCVById = async (req, res) => {
  try {
    const { id } = req.params;

    const cv = await createCVSchema.findById(id);

    if (!cv) {
      return res.status(404).json({
        success: false,
        message: "CV not found"
      });
    }

    // Increment view count
    cv.viewCount = (cv.viewCount || 0) + 1;
    await createCVSchema.save();

    res.status(200).json({
      success: true,
      data: cv
    });

  } catch (error) {
    console.error("Get CV Error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};

// Update CV
const updateCV = async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    const updatedCV = await createCVSchema.findByIdAndUpdate(
      id,
      {
        ...updateData,
        updatedAt: new Date()
      },
      { new: true, runValidators: true }
    );

    if (!updatedCV) {
      return res.status(404).json({
        success: false,
        message: "CV not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "CV updated successfully",
      data: updatedCV
    });

  } catch (error) {
    console.error("Update CV Error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};

// Delete CV
const deleteCV = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedCV = await createCVSchema.findByIdAndDelete(id);

    if (!deletedCV) {
      return res.status(404).json({
        success: false,
        message: "CV not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "CV deleted successfully"
    });

  } catch (error) {
    console.error("Delete CV Error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};

// Track download
const trackDownload = async (req, res) => {
  try {
    const { id } = req.params;

    const cv = await createCVSchema.findById(id);

    if (!cv) {
      return res.status(404).json({
        success: false,
        message: "CV not found"
      });
    }

    cv.downloadCount = (cv.downloadCount || 0) + 1;
    await createCVSchema.save();

    res.status(200).json({
      success: true,
      message: "Download tracked successfully",
      downloadCount: cv.downloadCount
    });

  } catch (error) {
    console.error("Track Download Error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};

export { 
  createCV,
  getUserCVs,
  getCVById,
  updateCV,
  deleteCV,
  trackDownload
};