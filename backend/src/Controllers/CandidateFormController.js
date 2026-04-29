import { CandidateForm } from "../models/CandidateFormSchema.js";

const CandidateFormController = async (req, res) => {
  try {
    const {
      // Personal Info
      fullName,
      fatherName,
      email,
      cnic,
      cnicphoto,
      phone,
      emphone,
      currentaddress,
      parmenentaddress,
      photo,

      // Service Details
      services,
      skills,
      certification,
      experience,
      languages,
      preferredArea,
      additionalInfo,

      // Availability & Salary
      workType,
      livePreference,
      availableDays,
      timeSlot,
      customTime,
      expectedSalary,
      salaryType,
      willingToTravel,

      // Bank & Trust
      paymentMethod,
      bankName,
      accountHolder,
      accountNumber,
      iban,
      branchCode,
      criminalRecord,
      criminalExplanation,
      healthCondition,
      policeVerification,
      agreePlatformRules,
    } = req.body;

    console.log("data comes from frontend", req.body);

    const existingUser = await CandidateForm.findOne({
      $or: [{ email: email }, { cnic: cnic }],
    });

    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "Application already submitted with this email or CNIC",
      });
    }

    const newApplication = await CandidateForm.create({
      // Personal Info
      fullName: fullName,
      fatherName: fatherName,
      email: email,
      cnic: cnic,
      cnicphoto: cnicphoto || null,
      phone: phone,
      emphone: emphone,
      currentaddress: currentaddress,
      parmenentaddress: parmenentaddress,
      photo: photo || null,

      // Service Details
      services: services,
      skills: skills,
      certification: certification || "",
      experience: experience || 0,
      languages: languages,
      preferredArea: preferredArea,
      additionalInfo: additionalInfo || "",

      // Availability & Salary
      workType: workType,
      livePreference: livePreference,
      availableDays: availableDays,
      timeSlot: timeSlot,
      customTime: customTime || "",
      expectedSalary: expectedSalary,
      salaryType: salaryType,
      willingToTravel: willingToTravel || false,

      // Bank & Trust
      paymentMethod: paymentMethod,
      bankName: bankName,
      accountHolder: accountHolder,
      accountNumber: accountNumber,
      iban: iban || "",
      branchCode: branchCode || "",
      criminalRecord: criminalRecord,
      criminalExplanation: criminalExplanation || "",
      healthCondition: healthCondition || "",
      policeVerification: policeVerification || null,
      agreePlatformRules: agreePlatformRules,

      // Metadata
      applicationStatus: "Pending",
      submittedAt: new Date(),
    });

    // Send success response
    res.status(201).json({
      success: true,
      message: "Application  submitted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};

export { CandidateFormController };
