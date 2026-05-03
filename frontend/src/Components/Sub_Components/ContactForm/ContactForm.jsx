// ContactForm.jsx
import React, { useState } from "react";
import "./ContactForm.css";
import {
  CheckCircle,
  Send,
  Loader,
  Mail,
  Phone,
  MapPin,
  Clock,
  User,
  MessageSquare,
  AlertCircle,
} from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import axios from "axios";
import { backend_Url } from "../../../../Config";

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

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    setSubmitError("");

    try {
      const response = await axios.post(
        `${backend_Url}/api/contactform/submit`,
        data,
      );
      console.log(data);
      

      if (response.data.success) {
        setSubmitSuccess(true);
        reset();
        setTimeout(() => setSubmitSuccess(false), 5000);
      }
    } catch (error) {
      console.error("Contact form error:", error);
      setSubmitError(
        error.response?.data?.message ||
          "Failed to send message. Please try again.",
      );
      setTimeout(() => setSubmitError(""), 5000);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="elite-contact-form-card">
      <div className="card-header">
        <h3>Institutional Inquiry</h3>
        <p>Direct communication with our administration</p>
      </div>

      {submitSuccess && (
        <div className="submission-alert success">
          <CheckCircle size={20} />
          <div className="alert-text">
            <strong>Inquiry Transmitted</strong>
            <span>
              Log ID: {Math.random().toString(36).substr(2, 9).toUpperCase()}
            </span>
          </div>
        </div>
      )}

      {submitError && (
        <div className="submission-alert error">
          <AlertCircle size={20} />
          <span>{submitError}</span>
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="form-body">
        <div className="field-grid">
          <div className="form-group">
            <label>
              <User size={14} /> Identity Name
            </label>
            <input
              type="text"
              placeholder="e.g. Julian Sterling"
              {...register("name")}
              className={errors.name ? "error" : ""}
            />
            {errors.name && (
              <span className="err-tip">{errors.name.message}</span>
            )}
          </div>

          <div className="form-group">
            <label>
              <Mail size={14} /> Credential Email
            </label>
            <input
              type="email"
              placeholder="name@domain.com"
              {...register("email")}
              className={errors.email ? "error" : ""}
            />
            {errors.email && (
              <span className="err-tip">{errors.email.message}</span>
            )}
          </div>
        </div>

        <div className="form-group">
          <label>
            <MessageSquare size={14} /> Subject Protocol
          </label>
          <input
            type="text"
            placeholder="Nature of your inquiry"
            {...register("subject")}
            className={errors.subject ? "error" : ""}
          />
          {errors.subject && (
            <span className="err-tip">{errors.subject.message}</span>
          )}
        </div>

        <div className="form-group">
          <label>Inquiry Documentation (Message)</label>
          <textarea
            placeholder="Detailed description of your requirement..."
            {...register("message")}
            className={errors.message ? "error" : ""}
            rows="5"
          />
          {errors.message && (
            <span className="err-tip">{errors.message.message}</span>
          )}
        </div>

        <button type="submit" className="submit-btn" disabled={isSubmitting}>
          {isSubmitting ? (
            <>
              <Loader size={18} className="spin" /> Syncing...
            </>
          ) : (
            <>
              Transmit Inquiry <Send size={18} />
            </>
          )}
        </button>
      </form>
    </div>
  );
};

export { ContactForm };
