// frontend/src/components/ContactForm.jsx
import React, { useState } from "react";
import "./ContactForm.css";
import { CheckCircle, Send, Loader } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
// import axios from "axios";

// Zod validation schema
const contactFormSchema = z.object({
  name: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .max(50, "Name is too long")
    .regex(/^[a-zA-Z\s]+$/, "Name can only contain letters and spaces"),

  email: z
    .string()
    .email("Please enter a valid email address")
    .min(5, "Email is required"),

  subject: z
    .string()
    .min(5, "Subject must be at least 5 characters")
    .max(100, "Subject is too long"),

  message: z
    .string()
    .min(10, "Message must be at least 10 characters")
    .max(1000, "Message is too long"),
});

const ContactForm = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
    },
    mode: "onChange",
  });

  // const onSubmit = async (data) => {
  //   setIsSubmitting(true);
  //   setSubmitError("");

  //   try {
  //     const response = await axios.post(
  //       "http://localhost:5000/api/contact/submit",
  //       data,
  //     );

  //     if (response.data.success) {
  //       setSubmitSuccess(true);
  //       reset(); // Reset form on success
  //       setTimeout(() => setSubmitSuccess(false), 5000);
  //     }
  //   } catch (error) {
  //     console.error("Contact form error:", error);
  //     setSubmitError(
  //       error.response?.data?.message ||
  //         "Failed to send message. Please try again.",
  //     );
  //     setTimeout(() => setSubmitError(""), 5000);
  //   } finally {
  //     setIsSubmitting(false);
  //   }
  // };

  return (
    <div className="contactform-container">
      <div className="heading">
        <h1>Tell Me About Yourself</h1>
      </div>

      <div className="para">
        We would love to hear from you—share your questions, feedback, or
        concerns, and our support team will respond as soon as possible.
      </div>

      {/* Success Message */}
      {submitSuccess && (
        <div className="success-message">
          <CheckCircle size={20} />
          <span>Message sent successfully! We'll get back to you soon.</span>
        </div>
      )}

      {/* Error Message */}
      {submitError && (
        <div className="error-message">
          <span>{submitError}</span>
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="form-section">
        <div className="form-inputs">
          <div className="input-group">
            <label>Full Name *</label>
            <input
              type="text"
              placeholder="Enter your full name"
              {...register("name")}
              className={errors.name ? "error" : ""}
            />
            {errors.name && (
              <span className="error-text">{errors.name.message}</span>
            )}
          </div>

          <div className="input-group">
            <label>Email Address *</label>
            <input
              type="email"
              placeholder="you@example.com"
              {...register("email")}
              className={errors.email ? "error" : ""}
            />
            {errors.email && (
              <span className="error-text">{errors.email.message}</span>
            )}
          </div>
        </div>

        <div className="input-group">
          <label>Subject *</label>
          <input
            type="text"
            placeholder="What is this regarding?"
            {...register("subject")}
            className={errors.subject ? "error" : ""}
          />
          {errors.subject && (
            <span className="error-text">{errors.subject.message}</span>
          )}
        </div>

        <div className="input-group">
          <label>Message *</label>
          <textarea
            placeholder="Please describe your query in detail..."
            {...register("message")}
            className={errors.message ? "error" : ""}
            rows="5"
          />
          {errors.message && (
            <span className="error-text">{errors.message.message}</span>
          )}
        </div>

        <div className="message-btn">
          <button type="submit" disabled={isSubmitting}>
            {isSubmitting ? (
              <>
                <Loader size={18} className="spinner" />
                Sending...
              </>
            ) : (
              <>
                Send Message
                <Send size={18} />
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export { ContactForm };
