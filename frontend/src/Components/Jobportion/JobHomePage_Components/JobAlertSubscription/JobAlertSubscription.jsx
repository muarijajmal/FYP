import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Bell, Sparkles, Send } from "lucide-react";
import { toast } from "react-toastify";
import "./JobAlertSubscription.css";

const emailSchema = z.object({
  email: z.string().email("Please enter a valid email address."),
});

const JobAlertSubscription = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(emailSchema),
  });

  const onSubmit = async (data) => {
    await new Promise((resolve) => setTimeout(resolve, 800));
    console.log("Subscription request:", data);
    toast.success("You're subscribed! Check your inbox for job alerts.");
    reset();
  };

  return (
    <section className="job-alert-section">
      <div className="section-container">
        <div className="alert-card">
          <div className="card-bg-decoration">
            <Sparkles className="deco-icon" size={200} />
          </div>

          <div className="alert-content">
            <div className="icon-wrapper">
              <Bell className="shake-anim" size={32} />
            </div>

            <div className="text-area">
              <h2>Get Job Alerts</h2>
              <p>
                Get the latest job notifications directly in your inbox. Never
                miss a good opportunity.
              </p>
            </div>

            <form className="alert-form" onSubmit={handleSubmit(onSubmit)}>
              <div className="input-field">
                <input
                  type="email"
                  placeholder="Enter your email address"
                  {...register("email")}
                  className={errors.email ? "error" : ""}
                />
                <button type="submit" disabled={isSubmitting}>
                  {isSubmitting ? (
                    "Subscribing..."
                  ) : (
                    <>
                      <span>Subscribe</span>
                      <Send size={18} />
                    </>
                  )}
                </button>
              </div>
              {errors.email && (
                <span className="error-msg">{errors.email.message}</span>
              )}
            </form>

            <p className="privacy-note">
              No spam. Safe & secure. Unsubscribe anytime.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export { JobAlertSubscription };
