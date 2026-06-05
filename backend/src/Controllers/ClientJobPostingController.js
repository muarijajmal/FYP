import { JobPosting } from "../models/ClientJobPostingSchema.js";
const ClientJobPosting = async (req, res) => {
  try {
    const {
      jobTitle,
      serviceType,
      description,
      city,
      area,
      fullAddress,
      workType,
      livePreference,
      workingDays,
      workingHours,
      startDate,
      genderPreference,
      experienceRequired,
      languageRequirement,
      salaryType,
      salaryBasis,
      salaryAmount,
      overtimePolicy,
      specialInstructions,
      urgentHiring,
      clientId,
      clientEmail,
      clientName,
    } = req.body;

    console.log("from frontend", req.body);

    const newJob = await JobPosting.create({
      jobTitle: jobTitle,
      serviceType: serviceType,
      description: description,
      city: city,
      area: area,
      fullAddress: fullAddress,
      workType: workType,
      livePreference: livePreference,
      workingDays: workingDays,
      workingHours: workingHours,
      startDate: startDate,
      genderPreference: genderPreference || "No Preference",
      experienceRequired: experienceRequired || 0,
      languageRequirement: languageRequirement || null,
      salaryType: salaryType,
      salaryBasis: salaryBasis,
      salaryAmount: salaryAmount,
      overtimePolicy: overtimePolicy || null,
      specialInstructions: specialInstructions || null,
      urgentHiring: urgentHiring || false,
      clientId: clientId,
      clientEmail: clientEmail,
      clientName: clientName,
      jobStatus: "Open",
      viewCount: 0,
    });

    // Send success response
    res.status(201).json({
      success: true,
      message: "Job  submitted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};

const getAllJobs = async (req, res) => {
  try {
    const jobs = await JobPosting.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: jobs.length,
      data: jobs,
    });
  } catch (error) {
    console.error("Error getting users:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};

export { ClientJobPosting, getAllJobs };
