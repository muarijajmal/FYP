import React from "react";
import "./ClientJobPosting.css";
import { useNavigate } from "react-router-dom";
import { BackNavigation } from "../JobComponents/JobBackNavigation/BackNavigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import axios from "axios";
import { backend_Url } from "../../../../Config";

// Zod validation schema for job posting
const jobPostingSchema = z.object({
  // Basic Job Information
  jobTitle: z
    .string()
    .min(5, "Job title must be at least 5 characters")
    .max(100, "Job title is too long"),
  serviceType: z.string().min(1, "Please select a service type"),
  description: z
    .string()
    .min(20, "Job description must be at least 20 characters")
    .max(2000, "Description is too long"),

  // Location Details
  city: z.string().min(2, "City name is required"),
  area: z.string().min(2, "Area/Sector is required"),
  fullAddress: z.string().min(10, "Please enter a complete address"),

  // Work Requirements
  workType: z.enum(["Full-Time", "Part-Time"], {
    required_error: "Please select work type",
  }),
  livePreference: z.enum(["Live-In", "Live-Out"], {
    required_error: "Please select live preference",
  }),
  workingDays: z
    .array(z.string())
    .min(1, "Please select at least one working day"),
  workingHours: z
    .string()
    .min(1, "Working hours are required")
    .regex(
      /^\d{1,2}\s?(AM|PM)\s?-\s?\d{1,2}\s?(AM|PM)$|^\d{1,2}:\d{2}\s?-\s?\d{1,2}:\d{2}$/,
      "Please enter valid working hours (e.g., 9 AM - 5 PM or 09:00 - 17:00)",
    ),
  startDate: z
    .string()
    .min(1, "Start date is required")
    .refine((date) => new Date(date) >= new Date(), {
      message: "Start date cannot be in the past",
    }),
  genderPreference: z.string().optional(),
  experienceRequired: z
    .number()
    .min(0, "Experience cannot be negative")
    .max(50, "Maximum 50 years")
    .optional(),
  languageRequirement: z.string().optional(),

  // Salary & Payment Details
  salaryType: z.enum(["Fixed", "Negotiable"], {
    required_error: "Please select salary type",
  }),
  salaryBasis: z.enum(["Monthly", "Daily"], {
    required_error: "Please select salary basis",
  }),
  overtimePolicy: z.string().optional(),

  // Additional Information
  specialInstructions: z.string().optional(),
  urgentHiring: z.boolean().default(false),
});

const ClientJobPosting = () => {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(jobPostingSchema),
    defaultValues: {
      jobTitle: "",
      serviceType: "",
      description: "",
      city: "",
      area: "",
      fullAddress: "",
      workType: "",
      livePreference: "",
      workingDays: [],
      workingHours: "",
      startDate: "",
      genderPreference: "",
      experienceRequired: "",
      languageRequirement: "",
      salaryType: "",
      salaryBasis: "",
      overtimePolicy: "",
      specialInstructions: "",
      urgentHiring: false,
    },
    mode: "onChange",
  });

  const selectedWorkingDays = watch("workingDays") || [];
  const serviceOptions = [
    "House Cleaning",
    "Cooking",
    "Babysitting",
    "Elderly Care",
    "Driver",
    "Laundry",
  ];
  const daysOfWeek = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday",
  ];

  const handleDayChange = (day, checked) => {
    const currentDays = [...selectedWorkingDays];
    if (checked) {
      currentDays.push(day);
    } else {
      const index = currentDays.indexOf(day);
      if (index > -1) currentDays.splice(index, 1);
    }
    setValue("workingDays", currentDays, { shouldValidate: true });
  };

  const onSubmit = async (data) => {
    const res = await axios.post(`${backend_Url}/api/jobpost/create`, data);
    console.log("Job Posting Data:", data);
    alert("Job Posted Successfully ✅");
    // Navigate to jobs page or dashboard
    navigate("/client/dashboard");
  };

  return (
    <>
      <BackNavigation />
      <main className="jobpost-wrapper">
        <section className="jobpost-card">
          <header>
            <h1>Post a New Job</h1>
          </header>

          <form onSubmit={handleSubmit(onSubmit)}>
            {/* BASIC JOB INFORMATION */}
            <fieldset>
              <legend>Basic Job Information</legend>

              <label>
                Job Title
                <input
                  type="text"
                  {...register("jobTitle")}
                  placeholder="e.g., Experienced House Cleaner Needed"
                />
                {errors.jobTitle && (
                  <span className="error-message">
                    {errors.jobTitle.message}
                  </span>
                )}
              </label>

              <label>
                Service Type
                <select {...register("serviceType")}>
                  <option value="">Select Service</option>
                  {serviceOptions.map((service) => (
                    <option key={service} value={service}>
                      {service}
                    </option>
                  ))}
                </select>
                {errors.serviceType && (
                  <span className="error-message">
                    {errors.serviceType.message}
                  </span>
                )}
              </label>

              <label>
                Job Description
                <textarea
                  {...register("description")}
                  placeholder="Describe the job responsibilities, requirements, and expectations..."
                  rows="4"
                />
                {errors.description && (
                  <span className="error-message">
                    {errors.description.message}
                  </span>
                )}
              </label>
            </fieldset>

            {/* LOCATION */}
            <fieldset>
              <legend>Location Details</legend>

              <label>
                City
                <input
                  type="text"
                  {...register("city")}
                  placeholder="e.g., Karachi, Lahore, Islamabad"
                />
                {errors.city && (
                  <span className="error-message">{errors.city.message}</span>
                )}
              </label>

              <label>
                Area / Sector
                <input
                  type="text"
                  {...register("area")}
                  placeholder="e.g., DHA, Gulshan, F-10"
                />
                {errors.area && (
                  <span className="error-message">{errors.area.message}</span>
                )}
              </label>

              <label>
                Full Address
                <textarea
                  {...register("fullAddress")}
                  placeholder="House #, Street #, Landmark"
                  rows="2"
                />
                {errors.fullAddress && (
                  <span className="error-message">
                    {errors.fullAddress.message}
                  </span>
                )}
              </label>
            </fieldset>

            {/* WORK REQUIREMENTS */}
            <fieldset>
              <legend>Work Requirements</legend>

              <label>
                Work Type
                <select {...register("workType")}>
                  <option value="">Select</option>
                  <option value="Full-Time">Full-Time</option>
                  <option value="Part-Time">Part-Time</option>
                </select>
                {errors.workType && (
                  <span className="error-message">
                    {errors.workType.message}
                  </span>
                )}
              </label>

              <label>
                Live Preference
                <select {...register("livePreference")}>
                  <option value="">Select</option>
                  <option value="Live-In">Live-In</option>
                  <option value="Live-Out">Live-Out</option>
                </select>
                {errors.livePreference && (
                  <span className="error-message">
                    {errors.livePreference.message}
                  </span>
                )}
              </label>

              <div className="checkbox-group">
                <p>Working Days *</p>
                {daysOfWeek.map((day) => (
                  <label key={day}>
                    <input
                      type="checkbox"
                      checked={selectedWorkingDays.includes(day)}
                      onChange={(e) => handleDayChange(day, e.target.checked)}
                    />
                    {day}
                  </label>
                ))}
                {errors.workingDays && (
                  <span className="error-message">
                    {errors.workingDays.message}
                  </span>
                )}
              </div>

              <label>
                Working Hours
                <input
                  type="text"
                  {...register("workingHours")}
                  placeholder="e.g., 9 AM - 5 PM or 09:00 - 17:00"
                />
                {errors.workingHours && (
                  <span className="error-message">
                    {errors.workingHours.message}
                  </span>
                )}
              </label>

              <label>
                Start Date
                <input type="date" {...register("startDate")} />
                {errors.startDate && (
                  <span className="error-message">
                    {errors.startDate.message}
                  </span>
                )}
              </label>

              <label>
                Gender Preference
                <select {...register("genderPreference")}>
                  <option value="">No Preference</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                </select>
              </label>

              <label>
                Experience Required (Years)
                <input
                  type="number"
                  {...register("experienceRequired", { valueAsNumber: true })}
                  min="0"
                  step="0.5"
                  placeholder="e.g., 2"
                />
                {errors.experienceRequired && (
                  <span className="error-message">
                    {errors.experienceRequired.message}
                  </span>
                )}
              </label>

              <label>
                Language Requirement
                <input
                  type="text"
                  {...register("languageRequirement")}
                  placeholder="e.g., English, Urdu, Arabic"
                />
              </label>
            </fieldset>

            {/* SALARY SECTION */}
            <fieldset>
              <legend>Salary & Payment Details</legend>

              <label>
                Salary Offered
                <select {...register("salaryType")}>
                  <option value="">Select</option>
                  <option value="Fixed">Fixed</option>
                  <option value="Negotiable">Negotiable</option>
                </select>
                {errors.salaryType && (
                  <span className="error-message">
                    {errors.salaryType.message}
                  </span>
                )}
              </label>

              <label>
                Salary Basis
                <select {...register("salaryBasis")}>
                  <option value="">Select</option>
                  <option value="Monthly">Monthly</option>
                  <option value="Daily">Daily</option>
                </select>
                {errors.salaryBasis && (
                  <span className="error-message">
                    {errors.salaryBasis.message}
                  </span>
                )}
              </label>

              <label>
                Overtime Policy
                <textarea
                  {...register("overtimePolicy")}
                  placeholder="Mention overtime rules if applicable"
                  rows="2"
                />
              </label>
            </fieldset>

            {/* SPECIAL INSTRUCTIONS */}
            <fieldset>
              <legend>Additional Information</legend>

              <label>
                Special Instructions
                <textarea
                  {...register("specialInstructions")}
                  placeholder="Any specific instructions or requirements for candidates"
                  rows="3"
                />
              </label>

              <label className="checkbox-label">
                <input type="checkbox" {...register("urgentHiring")} />
                Mark as Urgent Hiring
              </label>
            </fieldset>

            <button type="submit" className="submit-btn">
              Post Job
            </button>
          </form>
        </section>
      </main>
    </>
  );
};

export { ClientJobPosting };
