import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { HelpCircle, Mail, Phone, Send, Info } from "lucide-react";
import "./ClientSupport.css";

const supportSchema = z.object({
  subject: z.string().min(5, "Subject too short"),
  message: z.string().min(20, "Please provide more details"),
  priority: z.enum(["low", "medium", "high"]),
});

const ClientSupport = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(supportSchema),
    defaultValues: { priority: "low" },
  });

  const onSubmit = async (data) => {
    // BACKEND INTEGRATION POINT
    console.log("Submitting Support Ticket:", data);
    return new Promise((resolve) => setTimeout(resolve, 1000));
  };

  return (
    <div className="support-page">
      <div className="page-header">
        <h1>Help Center</h1>
        <p>Contact our support team for any inquiries or issues.</p>
      </div>

      <div className="support-grid">
        <div className="support-sidebar">
          <div className="contact-box">
            <div className="icon-main">
              <Mail size={24} />
            </div>
            <h3>Email Support</h3>
            <p>support@elitehome.com</p>
          </div>
          <div className="contact-box">
            <div className="icon-main">
              <Phone size={24} />
            </div>
            <h3>Phone Support</h3>
            <p>+1 800 ELITE-HOME</p>
          </div>
          <div className="faq-teaser">
            <Info size={20} />
            <p>
              Check our FAQ section for instant answers to common questions.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="support-form-card">
          <h2>Submit a Ticket</h2>

          <div className="input-group">
            <label>Subject</label>
            <input {...register("subject")} placeholder="What's the issue?" />
            {errors.subject && (
              <span className="error">{errors.subject.message}</span>
            )}
          </div>

          <div className="input-group">
            <label>Priority Level</label>
            <select {...register("priority")}>
              <option value="low">Low - General Question</option>
              <option value="medium">Medium - Fix Needed</option>
              <option value="high">High - Urgent Issue</option>
            </select>
          </div>

          <div className="input-group">
            <label>Message Details</label>
            <textarea
              {...register("message")}
              rows={6}
              placeholder="Describe your issue in detail..."
            />
            {errors.message && (
              <span className="error">{errors.message.message}</span>
            )}
          </div>

          <button type="submit" className="btn-send" disabled={isSubmitting}>
            {isSubmitting ? (
              "Sending..."
            ) : (
              <>
                <Send size={18} /> Send Ticket
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export  {ClientSupport};
