import React from "react";
import "./ClientJobPosting.css";
import { useNavigate } from "react-router-dom";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import axios from "axios";

import {
  Briefcase,
  MapPin,
  Clock,
  DollarSign,
  Info,
  Send,
  AlertCircle,
  Calendar,
  Layers,
} from "lucide-react";
import { BackNavigation } from "../JobComponents/JobBackNavigation/BackNavigation";
import { backend_Url } from "../../../../Config";

// Zod validation schema for job posting
const jobPostingSchema = z.object({
  jobTitle: z
    .string()
    .min(5, "Job title must be at least 5 characters")
    .max(100, "Job title is too long"),
  serviceType: z.string().min(1, "Please select a service type"),
  description: z
    .string()
    .min(20, "Job description must be at least 20 characters")
    .max(2000, "Description is too long"),
  city: z.string().min(2, "City name is required"),
  area: z.string().min(2, "Area/Sector is required"),
  fullAddress: z.string().min(10, "Please enter a complete address"),
  workType: z.enum(["Full-Time", "Part-Time"], {
    required_error: "Please select work type",
  }),
  livePreference: z.enum(["Live-In", "Live-Out"], {
    required_error: "Please select live preference",
  }),
  workingDays: z
    .array(z.string())
    .min(1, "Please select at least one working day"),
  workingHours: z.string().min(1, "Working hours are required"),
  startDate: z.string().min(1, "Start date is required"),
  genderPreference: z.string().optional(),
  experienceRequired: z
    .number()
    .min(0, "Experience cannot be negative")
    .max(50, "Maximum 50 years")
    .optional(),
  languageRequirement: z.string().optional(),
  salaryType: z.enum(["Fixed", "Negotiable"], {
    required_error: "Please select salary type",
  }),
  salaryBasis: z.enum(["Monthly", "Daily"], {
    required_error: "Please select salary basis",
  }),
  overtimePolicy: z.string().optional(),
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
      experienceRequired: 0,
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
    try {
      const res = await axios.post(`${backend_Url}/api/jobpost/create`, data);
      alert("Job Posted Successfully ✅");
      navigate("/jobs/joblistings");
    } catch (error) {
      console.error("Submission error:", error);
      alert("Failed to post job. Please try again.");
    }
  };

  return (
    <>
      <div className="jobpost_nav_wrapper">
        <BackNavigation />
      </div>
      <main className="jobpost-wrapper">
        <section className="jobpost-card">
          <header>
            <h1>Post a Job Opportunity</h1>
            <p style={{ color: "#64748b", marginTop: "8px" }}>
              Find the best talent for your household or facility
            </p>
          </header>

          <form onSubmit={handleSubmit(onSubmit)}>
            {/* BASIC JOB INFORMATION */}
            <fieldset>
              <legend>
                <Briefcase size={20} /> Basic Job Information
              </legend>

              <div className="form-grid">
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
              </div>

              <label>
                Detailed Job Description
                <textarea
                  {...register("description")}
                  placeholder="Describe the job responsibilities, specific tasks, and any special requirements for candidates..."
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
              <legend>
                <MapPin size={20} /> Location Details
              </legend>

              <div className="form-grid">
                <label>
                  City
                  <input
                    type="text"
                    {...register("city")}
                    placeholder="e.g., Karachi"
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
                    placeholder="e.g., DHA Phase 6"
                  />
                  {errors.area && (
                    <span className="error-message">{errors.area.message}</span>
                  )}
                </label>
              </div>

              <label>
                Full Precise Address
                <textarea
                  {...register("fullAddress")}
                  placeholder="Apartment/House #, Street name, Landmark"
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
              <legend>
                <Clock size={20} /> Working Schedule
              </legend>

              <div className="form-grid">
                <label>
                  Work Arrangement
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
                  Live-In/Out
                  <select {...register("livePreference")}>
                    <option value="">Select</option>
                    <option value="Live-In">Live-In (Stay at home)</option>
                    <option value="Live-Out">Live-Out (Commute)</option>
                  </select>
                  {errors.livePreference && (
                    <span className="error-message">
                      {errors.livePreference.message}
                    </span>
                  )}
                </label>
              </div>

              <div className="checkbox-group">
                <p>Select Required Working Days</p>
                <div className="days-grid">
                  {daysOfWeek.map((day) => (
                    <label
                      key={day}
                      className={
                        selectedWorkingDays.includes(day) ? "active" : ""
                      }
                    >
                      <input
                        type="checkbox"
                        checked={selectedWorkingDays.includes(day)}
                        onChange={(e) => handleDayChange(day, e.target.checked)}
                      />
                      {day}
                    </label>
                  ))}
                </div>
                {errors.workingDays && (
                  <span className="error-message">
                    {errors.workingDays.message}
                  </span>
                )}
              </div>

              <div className="form-grid">
                <label>
                  Shift Timing
                  <input
                    type="text"
                    {...register("workingHours")}
                    placeholder="e.g., 9 AM - 5 PM"
                  />
                  {errors.workingHours && (
                    <span className="error-message">
                      {errors.workingHours.message}
                    </span>
                  )}
                </label>

                <label>
                  Expected Start Date
                  <input type="date" {...register("startDate")} />
                  {errors.startDate && (
                    <span className="error-message">
                      {errors.startDate.message}
                    </span>
                  )}
                </label>
              </div>

              <div className="form-grid">
                <label>
                  Gender Preference
                  <select {...register("genderPreference")}>
                    <option value="No Preference">No Preference</option>
                    <option value="Male">Male Only</option>
                    <option value="Female">Female Only</option>
                  </select>
                </label>

                <label>
                  Experience Required (Years)
                  <input
                    type="number"
                    {...register("experienceRequired", { valueAsNumber: true })}
                    min="0"
                    placeholder="e.g., 2"
                  />
                </label>
              </div>
            </fieldset>

            {/* SALARY SECTION */}
            <fieldset>
              <legend>
                <DollarSign size={20} /> Compensation Details
              </legend>

              <div className="form-grid">
                <label>
                  Salary Selection
                  <select {...register("salaryType")}>
                    <option value="">Select</option>
                    <option value="Fixed">Fixed Amount</option>
                    <option value="Negotiable">Negotiable</option>
                  </select>
                  {errors.salaryType && (
                    <span className="error-message">
                      {errors.salaryType.message}
                    </span>
                  )}
                </label>

                <label>
                  Payment Cycle
                  <select {...register("salaryBasis")}>
                    <option value="">Select</option>
                    <option value="Monthly">Monthly Basis</option>
                    <option value="Daily">Daily Wages</option>
                  </select>
                  {errors.salaryBasis && (
                    <span className="error-message">
                      {errors.salaryBasis.message}
                    </span>
                  )}
                </label>
              </div>

              <label>
                Extra Time / Overtime Policy
                <textarea
                  {...register("overtimePolicy")}
                  placeholder="e.g., Paid extra for late hours or holidays"
                  rows="2"
                />
              </label>
            </fieldset>

            {/* SPECIAL INSTRUCTIONS */}
            <fieldset>
              <legend>
                <Info size={20} /> Additional Information
              </legend>

              <label>
                Special Candidate Instructions
                <textarea
                  {...register("specialInstructions")}
                  placeholder="Mention anything specific like dog-friendly, non-smoker, etc."
                  rows="3"
                />
              </label>

              <label className="checkbox-label">
                <input type="checkbox" {...register("urgentHiring")} />
                <span
                  style={{ display: "flex", alignItems: "center", gap: "8px" }}
                >
                  <AlertCircle size={18} /> Mark this as an Urgent Hiring
                </span>
              </label>
            </fieldset>

            <button
              type="submit"
              className="submit-btn"
              style={{ marginTop: "20px" }}
            >
              <Send size={20} />
              Publish Job Opportunity
            </button>
          </form>
        </section>
      </main>
    </>
  );
};

export { ClientJobPosting };
