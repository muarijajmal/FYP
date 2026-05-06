import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Bell, Sparkles, Send } from "lucide-react";
import { toast } from "react-toastify";
import "./JobAlertSubscription.css";

const emailSchema = z.object({
  email: z
    .string()
    .email("Please enter a valid institutional or personal email."),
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
    // Simulate real integration
    await new Promise((resolve) => setTimeout(resolve, 800));
    console.log("Subscription request:", data);
    toast.success("Intelligence feed frequency established. Check your inbox.");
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
              <h2>Master the Marketplace</h2>
              <p>
                Configure instant intelligence alerts. Be the first to intercept
                high-yield openings matching your specialty protocols.
              </p>
            </div>

            <form className="alert-form" onSubmit={handleSubmit(onSubmit)}>
              <div className="input-field">
                <input
                  type="email"
                  placeholder="Intercept frequency: your@email.com"
                  {...register("email")}
                  className={errors.email ? "error" : ""}
                />
                <button type="submit" disabled={isSubmitting}>
                  {isSubmitting ? (
                    "Syncing..."
                  ) : (
                    <>
                      <span>Establish Flux</span>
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
              Zero noise policy. encrypted delivery. Instant opt-out.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export { JobAlertSubscription };
