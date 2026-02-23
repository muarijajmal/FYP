import React, { useState } from "react";
import "./CandidateForm.css";
import { PersonalInfo } from "./StepOfForm/PersonalInfo";
import { ServiceDetails } from "./StepOfForm/ServiceDetails";
import { AvailabilitySalary } from "./StepOfForm/AvailabilitySalary";
import { BankTrust } from "./StepOfForm/BankTrust";
import { ReviewSubmit } from "./StepOfForm/ReviewSubmit";
import { ProgressBar } from "./ProgressBar";
import { useNavigate } from "react-router-dom";

const CandidateForm = () => {
  const [step, setStep] = useState(1);

  const [formData, setFormData] = useState({
    // Personal Info
    fullName: "",
    fatherName: "",
    cnic: "",
    cnicphoto: null,
    currentaddress: "",
    parmenentaddress: "",
    email: "",
    phone: "",
    emphone: "",
    photo: null,

    // Service Details
    services: [],
    experience: "",
    languages: "",
    preferredArea: "",
    certification: "",
    additionalInfo: "",

    // Availability
    workType: "", // Full-Time / Part-Time
    livePreference: "", // Live-In / Live-Out
    availableDays: [], // Checkbox array
    timeSlot: "", // Morning / Evening / Custom
    customTime: "", // If custom selected
    expectedSalary: "",
    salaryType: "", // Monthly / Daily / Hourly
    willingToTravel: false,

    // Bank Details
    bankName: "",
    accountHolder: "",
    accountNumber: "",
    iban: "",
    branchCode: "",
    paymentMethod: "",

    // Trust Section
    criminalRecord: "",
    criminalExplanation: "",
    healthCondition: "",
    policeVerification: null,
    agreePlatformRules: false,
  });

  const nextStep = () => setStep(step + 1);
  const prevStep = () => setStep(step - 1);

  const handleChange = (e) => {
    const { name, value, type, checked, files } = e.target;

    if (type === "checkbox" && name === "availableDays") {
      setFormData({
        ...formData,
        availableDays: checked
          ? [...formData.availableDays, value]
          : formData.availableDays.filter((day) => day !== value),
      });
    } else if (type === "checkbox" && name === "services") {
      setFormData({
        ...formData,
        services: checked
          ? [...formData.services, value]
          : formData.services.filter((service) => service !== value),
      });
    } else if (type === "checkbox") {
      setFormData({ ...formData, [name]: checked });
    } else if (type === "file") {
      setFormData({ ...formData, [name]: files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = () => {
    alert("Successfully Applied for a Job ✅");
    console.log(formData);
  };

  const navigate = useNavigate();

  return (
    <>
      <main className="form-wrapper">
        <div className="home-button">
          <button onClick={()=>navigate("/jobhome")}>
            <i className="fa-solid fa-arrow-right"></i>back to home
          </button>
        </div>

        <section className="form-card">
          <header>
            <h1>Job Application Form</h1>
          </header>

          <ProgressBar step={step} />

          {step === 1 && (
            <PersonalInfo
              formData={formData}
              handleChange={handleChange}
              nextStep={nextStep}
            />
          )}

          {step === 2 && (
            <ServiceDetails
              formData={formData}
              handleChange={handleChange}
              nextStep={nextStep}
              prevStep={prevStep}
            />
          )}

          {step === 3 && (
            <AvailabilitySalary
              formData={formData}
              handleChange={handleChange}
              nextStep={nextStep}
              prevStep={prevStep}
            />
          )}

          {step === 4 && (
            <BankTrust
              formData={formData}
              handleChange={handleChange}
              nextStep={nextStep}
              prevStep={prevStep}
            />
          )}

          {step === 5 && (
            <ReviewSubmit
              formData={formData}
              prevStep={prevStep}
              handleSubmit={handleSubmit}
            />
          )}
        </section>
      </main>
    </>
  );
};

export { CandidateForm };
