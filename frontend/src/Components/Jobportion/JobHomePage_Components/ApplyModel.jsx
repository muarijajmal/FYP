import React, { useState } from "react";
import { X, CheckCircle } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import axios from "axios";

import "../../../Pages/JobPage/JobCategoryListings/JobCategoryListings.css";
import { backend_Url } from "../../../../Config";
const applicationSchema = z.object({
  fullName: z
    .string()
    .min(2, "Full name must be at least 2 characters")
    .max(50, "Full name is too long"),
  email: z.string().email("Please enter a valid email address"),
  phone: z
    .string()
    .regex(
      /^\+?[\d\s()-]{10,}$/,
      "Please enter a valid phone number (minimum 10 digits)",
    ),
  experience: z.string().min(1, "Please select your experience level"),
  skills: z
    .string()
    .min(3, "Please list your relevant skills")
    .max(500, "Skills list is too long"),
  coverMessage: z
    .string()
    .min(20, "Message must be at least 20 characters")
    .max(1000, "Message is too long"),
  employeecode: z.string().length(4, "Code must be exactly 4 digits"),
  resume: z.any().optional(),
});

const ApplyModal = ({ isOpen, onClose, jobData }) => {
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    reset,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(applicationSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      experience: "",
      skills: "",
      coverMessage: "",
      employeecode: "",
      resume: null,
    },
    mode: "onChange",
  });

  const selectedResume = watch("resume");

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      const applicationData = {
        jobId: jobData.id,
        jobTitle: jobData.title,
        jobCategory: jobData.category,
        fullName: data.fullName,
        email: data.email,
        phone: data.phone,
        experience: data.experience,
        skills: data.skills,
        coverMessage: data.coverMessage,
        employeecode: data.employeecode,
      };

      const response = await axios.post(
        `${backend_Url}/api/jobapplication/submit`,
        applicationData,
      );

      if (response.data.success) {
        setSuccess(true);
        setTimeout(() => {
          onClose();
          reset();
          setSuccess(false);
        }, 2500);
      }
    } catch (error) {
      console.error("Error submitting job application:", error);
      alert(error.response?.data?.message || "Failed to submit. Try again.");
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="job_listings_modal_overlay" onClick={onClose}>
      <div className="job_listings_modal" onClick={(e) => e.stopPropagation()}>
        <button onClick={onClose} className="job_listings_modal_close">
          <X size={20} />
        </button>

        {success ? (
          <div className="job_listings_success">
            <div className="job_listings_success_icon">
              <CheckCircle size={40} />
            </div>
            <h2>Success!</h2>
            <p>Your application was sent to our hiring team.</p>
          </div>
        ) : (
          <>
            <h2 className="job_listings_modal_title">Apply Now</h2>
            <p className="job_listings_modal_subtitle">
              Position: {jobData?.title}
            </p>

            <form
              onSubmit={handleSubmit(onSubmit)}
              className="job_listings_form"
            >
              <div className="job_listings_form_group">
                <label>
                  Your Name <span>*</span>
                </label>
                <input
                  type="text"
                  {...register("fullName")}
                  className={errors.fullName ? "error" : ""}
                />
                {errors.fullName && (
                  <p className="job_listings_error">
                    {errors.fullName.message}
                  </p>
                )}
              </div>

              <div className="job_listings_form_group">
                <label>
                  Email Address <span>*</span>
                </label>
                <input
                  type="email"
                  {...register("email")}
                  className={errors.email ? "error" : ""}
                />
                {errors.email && (
                  <p className="job_listings_error">{errors.email.message}</p>
                )}
              </div>

              <div className="job_listings_form_group">
                <label>
                  Phone <span>*</span>
                </label>
                <input
                  type="tel"
                  {...register("phone")}
                  className={errors.phone ? "error" : ""}
                />
                {errors.phone && (
                  <p className="job_listings_error">{errors.phone.message}</p>
                )}
              </div>

              <div className="job_listings_form_group">
                <label>
                  Work Experience <span>*</span>
                </label>
                <select
                  {...register("experience")}
                  className={errors.experience ? "error" : ""}
                >
                  <option value="">Choose experience...</option>
                  <option value="0-1">0-1 Year</option>
                  <option value="1-3">1-3 Years</option>
                  <option value="3+">3+ Years</option>
                </select>
                {errors.experience && (
                  <p className="job_listings_error">
                    {errors.experience.message}
                  </p>
                )}
              </div>

              <div className="job_listings_form_group">
                <label>
                  Key Skills <span>*</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g. Cleaning, Driving..."
                  {...register("skills")}
                  className={errors.skills ? "error" : ""}
                />
                {errors.skills && (
                  <p className="job_listings_error">{errors.skills.message}</p>
                )}
              </div>

              <div className="job_listings_form_group">
                <label>
                  About You <span>*</span>
                </label>
                <textarea
                  {...register("coverMessage")}
                  rows={3}
                  placeholder="Tell us why you are a good fit..."
                  className={errors.coverMessage ? "error" : ""}
                />
                {errors.coverMessage && (
                  <p className="job_listings_error">
                    {errors.coverMessage.message}
                  </p>
                )}
              </div>

              <div className="job_listings_form_group">
                <label>
                  Employee Code <span>*</span>
                </label>
                <input
                  type="text"
                  placeholder="4-digit code"
                  {...register("employeecode")}
                  className={errors.employeecode ? "error" : ""}
                />
                {errors.employeecode && (
                  <p className="job_listings_error">
                    {errors.employeecode.message}
                  </p>
                )}
              </div>

              <div className="job_listings_form_group">
                <label>Upload CV (PDF/DOC)</label>
                <input
                  type="file"
                  onChange={(e) => setValue("resume", e.target.files?.[0])}
                />
                {selectedResume && (
                  <p className="job_listings_file">{selectedResume.name}</p>
                )}
              </div>

              <div className="job_listings_form_actions">
                <button
                  type="button"
                  onClick={onClose}
                  className="job_listings_cancel_btn"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="job_listings_submit_btn"
                >
                  {loading ? "Sending..." : "Apply Now"}
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
};

export { ApplyModal };
