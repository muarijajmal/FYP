import React, { useState } from "react";
import "./CandidateForm.css";
import { useForm, FormProvider } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { PersonalInfo } from "./StepOfForm/PersonalInfo";
import { ServiceDetails } from "./StepOfForm/ServiceDetails";
import { AvailabilitySalary } from "./StepOfForm/AvailabilitySalary";
import { BankTrust } from "./StepOfForm/BankTrust";
import { ReviewSubmit } from "./StepOfForm/ReviewSubmit";
import { ProgressBar } from "./ProgressBar";
import { BackNavigation } from "../JobComponents/JobBackNavigation/BackNavigation";
import { backend_Url } from "../../../../Config";
import axios from "axios";
import { toast , ToastContainer} from "react-toastify";

// Main Zod schema for the entire form
const candidateFormSchema = z
  .object({
    // Personal Info
    fullName: z
      .string()
      .min(2, "Full name must be at least 2 characters")
      .max(50, "Full name is too long"),
    fatherName: z.string().min(2, "Father name must be at least 2 characters"),
    email: z.string().email("Please enter a valid email address"),
    cnic: z
      .string()
      .regex(
        /^\d{5}-\d{7}-\d$|^\d{13}$/,
        "Please enter a valid CNIC number (12345-1234567-1 or 13 digits)",
      ),
    cnicphoto: z.any().optional(),
    phone: z
      .string()
      .regex(/^\d{11}$/, "Please enter a valid 11-digit phone number"),
    emphone: z
      .string()
      .regex(
        /^\d{11}$/,
        "Please enter a valid 11-digit emergency phone number",
      ),
    currentaddress: z.string().min(5, "Current address is required"),
    parmenentaddress: z.string().min(5, "Permanent address is required"),
    photo: z.any().optional(),

    // Service Details
    services: z.array(z.string()).min(1, "Please select at least one service"),
    skills: z.string().min(5, "Please describe your skills"),
    certification: z.string().optional(),
    experience: z
      .number()
      .min(0, "Experience cannot be negative")
      .max(50, "Maximum 50 years"),
    languages: z.string().min(2, "Please list at least one language"),
    preferredArea: z.string().min(3, "Please specify preferred work area"),
    additionalInfo: z.string().optional(),

    // Availability & Salary
    workType: z.enum(["Full-Time", "Part-Time"], {
      required_error: "Please select work type",
    }),
    livePreference: z.enum(["Live-In", "Live-Out"], {
      required_error: "Please select live preference",
    }),
    availableDays: z
      .array(z.string())
      .min(1, "Please select at least one available day"),
    timeSlot: z.string().min(1, "Please select time slot"),
    customTime: z.string().optional(),
    expectedSalary: z
      .number()
      .min(1000, "Salary must be at least 1000")
      .max(500000, "Maximum salary limit exceeded"),
    salaryType: z.enum(["Monthly", "Daily", "Hourly"], {
      required_error: "Please select salary type",
    }),
    willingToTravel: z.boolean().default(false),

    // Bank & Trust
    paymentMethod: z.string().min(1, "Please select payment method"),
    bankName: z.string().min(2, "Bank name is required"),
    accountHolder: z.string().min(2, "Account holder name is required"),
    accountNumber: z.string().min(5, "Account number is required"),
    iban: z.string().optional(),
    branchCode: z.string().optional(),
    criminalRecord: z.enum(["Yes", "No"], {
      required_error: "Please select an option",
    }),
    criminalExplanation: z.string().optional(),
    healthCondition: z.string().optional(),
    policeVerification: z.any().optional(),
    agreePlatformRules: z.boolean().refine((val) => val === true, {
      message: "You must agree to the platform rules",
    }),
  })
  .refine(
    (data) => {
      if (data.criminalRecord === "Yes") {
        return data.criminalExplanation && data.criminalExplanation.length > 5;
      }
      return true;
    },
    {
      message: "Please explain your criminal record",
      path: ["criminalExplanation"],
    },
  )
  .refine(
    (data) => {
      if (data.timeSlot === "Custom") {
        return data.customTime && data.customTime.length > 0;
      }
      return true;
    },
    {
      message: "Please enter custom time",
      path: ["customTime"],
    },
  );

const CandidateForm = () => {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);

  const methods = useForm({
    resolver: zodResolver(candidateFormSchema),
    defaultValues: {
      fullName: "",
      fatherName: "",
      email: "",
      cnic: "",
      cnicphoto: null,
      phone: "",
      emphone: "",
      currentaddress: "",
      parmenentaddress: "",
      photo: null,
      services: [],
      skills: "",
      certification: "",
      experience: 0,
      languages: "",
      preferredArea: "",
      additionalInfo: "",
      workType: "",
      livePreference: "",
      availableDays: [],
      timeSlot: "",
      customTime: "",
      expectedSalary: "",
      salaryType: "",
      willingToTravel: false,
      paymentMethod: "",
      bankName: "",
      accountHolder: "",
      accountNumber: "",
      iban: "",
      branchCode: "",
      criminalRecord: "",
      criminalExplanation: "",
      healthCondition: "",
      policeVerification: null,
      agreePlatformRules: false,
    },
    mode: "onChange",
  });

  const nextStep = async () => {
    let fieldsToValidate = [];

    switch (step) {
      case 1:
        fieldsToValidate = [
          "fullName",
          "fatherName",
          "email",
          "cnic",
          "phone",
          "emphone",
          "currentaddress",
          "parmenentaddress",
        ];
        break;
      case 2:
        fieldsToValidate = [
          "services",
          "skills",
          "experience",
          "languages",
          "preferredArea",
        ];
        break;
      case 3:
        fieldsToValidate = [
          "workType",
          "livePreference",
          "availableDays",
          "timeSlot",
          "expectedSalary",
          "salaryType",
        ];
        break;
      case 4:
        fieldsToValidate = [
          "paymentMethod",
          "bankName",
          "accountHolder",
          "accountNumber",
          "criminalRecord",
          "agreePlatformRules",
        ];
        break;
      default:
        break;
    }

    const isValid = await methods.trigger(fieldsToValidate);
    if (isValid) {
      setStep(step + 1);
    }
  };

  const prevStep = () => setStep(step - 1);

  const onSubmit = async (data) => {
    setLoading(true);

    try {
      // Create formData object manually
      const formData = {
        // Personal Info
        fullName: data.fullName,
        fatherName: data.fatherName,
        email: data.email,
        cnic: data.cnic,
        cnicphoto: data.cnicphoto,
        phone: data.phone,
        emphone: data.emphone,
        currentaddress: data.currentaddress,
        parmenentaddress: data.parmenentaddress,
        photo: data.photo,

        // Service Details
        services: data.services,
        skills: data.skills,
        certification: data.certification || "",
        experience: Number(data.experience),
        languages: data.languages,
        preferredArea: data.preferredArea,
        additionalInfo: data.additionalInfo || "",

        // Availability & Salary
        workType: data.workType,
        livePreference: data.livePreference,
        availableDays: data.availableDays,
        timeSlot: data.timeSlot,
        customTime: data.customTime || "",
        expectedSalary: Number(data.expectedSalary),
        salaryType: data.salaryType,
        willingToTravel: data.willingToTravel,

        // Bank & Trust
        paymentMethod: data.paymentMethod,
        bankName: data.bankName,
        accountHolder: data.accountHolder,
        accountNumber: data.accountNumber,
        iban: data.iban || "",
        branchCode: data.branchCode || "",
        criminalRecord: data.criminalRecord,
        criminalExplanation: data.criminalExplanation || "",
        healthCondition: data.healthCondition || "",
        policeVerification: data.policeVerification,
        agreePlatformRules: data.agreePlatformRules,
      };

      console.log("Sending data to backend:", formData);

      // Send to backend
      const res = await axios.post(
        `${backend_Url}api/candidateform/createcandidate`,
        formData,
      );

      console.log("Response from backend:", res.formData);

      if (res.data.success) {
        // Show success message
        toast.success("Application submitted successfully!");

        // Reset form after 2 seconds
        setTimeout(() => {
          methods.reset();
          setStep(1);
        }, 2000);
      }
    } catch (error) {
      console.error("Submission error:", error);

      // Show error message
      const errorMsg =
        error.res?.data?.message || "Submission failed! Please try again.";
      toast.error(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <FormProvider {...methods}>
      <ToastContainer />
      <BackNavigation />
      <main className="form-wrapper">
        <section className="form-card">
          <header>
            <h1>Job Application Form</h1>
          </header>

          <ProgressBar step={step} />

          {/* Wrap in form tag */}
          <form onSubmit={methods.handleSubmit(onSubmit)}>
            {step === 1 && <PersonalInfo nextStep={nextStep} />}
            {step === 2 && (
              <ServiceDetails nextStep={nextStep} prevStep={prevStep} />
            )}
            {step === 3 && (
              <AvailabilitySalary nextStep={nextStep} prevStep={prevStep} />
            )}
            {step === 4 && (
              <BankTrust nextStep={nextStep} prevStep={prevStep} />
            )}
            {step === 5 && (
              <ReviewSubmit prevStep={prevStep} loading={loading} />
            )}
          </form>
        </section>
      </main>
    </FormProvider>
  );
};

export { CandidateForm };
