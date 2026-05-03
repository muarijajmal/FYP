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
    <div className="contact_form_wrapper">
      <div className="contact_form_container">
        {/* Left Side - Contact Info */}
        <div className="contact_info_sidebar">
          <div className="contact_info_header">
            <div className="contact_info_icon">
              <Mail size={32} />
            </div>
            <h2>Get in Touch</h2>
            <p>
              We'd love to hear from you. Send us a message and we'll respond as
              soon as possible.
            </p>
          </div>

          <div className="contact_info_details">
            <div className="contact_info_item">
              <div className="contact_info_item_icon">
                <Mail size={18} />
              </div>
              <div>
                <h4>Email Us</h4>
                <a href="mailto:support@cleanhub.com">support@cleanhub.com</a>
              </div>
            </div>

            <div className="contact_info_item">
              <div className="contact_info_item_icon">
                <Phone size={18} />
              </div>
              <div>
                <h4>Call Us</h4>
                <a href="tel:+923001234567">+92 300 1234567</a>
              </div>
            </div>

            <div className="contact_info_item">
              <div className="contact_info_item_icon">
                <MapPin size={18} />
              </div>
              <div>
                <h4>Visit Us</h4>
                <p>123 Main Street, Karachi, Pakistan</p>
              </div>
            </div>

            <div className="contact_info_item">
              <div className="contact_info_item_icon">
                <Clock size={18} />
              </div>
              <div>
                <h4>Working Hours</h4>
                <p>Mon - Fri: 9:00 AM - 6:00 PM</p>
              </div>
            </div>
          </div>

          <div className="contact_social_links">
            <button className="social_btn">📘 Facebook</button>
            <button className="social_btn">📸 Instagram</button>
            <button className="social_btn">💼 LinkedIn</button>
          </div>
        </div>

        {/* Right Side - Contact Form */}
        <div className="contact_form_content">
          <div className="contact_form_header">
            <h1>Send us a Message</h1>
            <p>
              Fill out the form below and we'll get back to you within 24 hours.
            </p>
          </div>

          {/* Success Message */}
          {submitSuccess && (
            <div className="contact_success_message">
              <CheckCircle size={20} />
              <div>
                <strong>Message Sent Successfully!</strong>
                <span>We'll get back to you soon.</span>
              </div>
            </div>
          )}

          {/* Error Message */}
          {submitError && (
            <div className="contact_error_message">
              <AlertCircle size={20} />
              <span>{submitError}</span>
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="contact_form">
            <div className="contact_form_row">
              <div className="contact_form_group">
                <label>
                  <User size={16} />
                  Full Name <span>*</span>
                </label>
                <input
                  type="text"
                  placeholder="Enter your full name"
                  {...register("name")}
                  className={errors.name ? "error" : ""}
                />
                {errors.name && (
                  <span className="contact_error_text">
                    {errors.name.message}
                  </span>
                )}
              </div>

              <div className="contact_form_group">
                <label>
                  <Mail size={16} />
                  Email Address <span>*</span>
                </label>
                <input
                  type="email"
                  placeholder="you@example.com"
                  {...register("email")}
                  className={errors.email ? "error" : ""}
                />
                {errors.email && (
                  <span className="contact_error_text">
                    {errors.email.message}
                  </span>
                )}
              </div>
            </div>

            <div className="contact_form_group">
              <label>
                <MessageSquare size={16} />
                Subject <span>*</span>
              </label>
              <input
                type="text"
                placeholder="What is this regarding?"
                {...register("subject")}
                className={errors.subject ? "error" : ""}
              />
              {errors.subject && (
                <span className="contact_error_text">
                  {errors.subject.message}
                </span>
              )}
            </div>

            <div className="contact_form_group">
              <label>
                Message <span>*</span>
              </label>
              <textarea
                placeholder="Please describe your query in detail..."
                {...register("message")}
                className={errors.message ? "error" : ""}
                rows="5"
              />
              {errors.message && (
                <span className="contact_error_text">
                  {errors.message.message}
                </span>
              )}
            </div>

            <button
              type="submit"
              className="contact_submit_btn"
              disabled={isSubmitting}
            >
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
          </form>
        </div>
      </div>
    </div>
  );
};

export { ContactForm };
