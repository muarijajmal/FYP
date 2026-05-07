import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
// import axios from "axios";
// import toast from "react-hot-toast";
import "./ForgotPassword.css";
import { backend_Url } from "../../../../Config";

// Zod validation schema
const forgotPasswordSchema = z.object({
  email: z
    .string()
    .email("Please enter a valid email address")
    .min(1, "Email is required"),
});

const ForgotPassword = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [isEmailSent, setIsEmailSent] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: zodResolver(forgotPasswordSchema),
  });

  // const onSubmit = async (data) => {
  //   setIsLoading(true);
  //   try {
  //     const response = await axios.post(
  //       `${backend_Url}/api/auth/forgot-password`,
  //       data,
  //     );

  //     if (response.data.success) {
  //       setIsEmailSent(true);
  //       toast.success(response.data.message);
  //       reset();
  //     }
  //   } catch (error) {
  //     const message = error.response?.data?.message || "Something went wrong";
  //     toast.error(message);
  //   } finally {
  //     setIsLoading(false);
  //   }
  // };

  return (
    <div className="forgot-password-container">
      <div className="forgot-password-card">
        <div className="card-header">
          <h2>Forgot Password?</h2>
          <p>Enter your email to receive reset instructions</p>
        </div>

        {!isEmailSent ? (
          <form
            onSubmit={handleSubmit}
            className="forgot-password-form"
          >
            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                id="email"
                type="email"
                placeholder="you@example.com"
                className={`form-input ${errors.email ? "error" : ""}`}
                {...register("email")}
              />
              {errors.email && (
                <span className="error-message">{errors.email.message}</span>
              )}
            </div>

            <button
              type="submit"
              className="submit-button"
              disabled={isLoading}
            >
              {isLoading ? (
                <span className="loading-spinner"></span>
              ) : (
                "Send Reset Link"
              )}
            </button>
          </form>
        ) : (
          <div className="success-message">
            <div className="success-icon">✓</div>
            <h3>Check Your Email</h3>
            <p>We've sent password reset instructions to your email address.</p>
            <button
              onClick={() => setIsEmailSent(false)}
              className="back-button"
            >
              Send Again
            </button>
          </div>
        )}

        <div className="card-footer">
          <a href="/login" className="back-to-login">
            ← Back to Login
          </a>
        </div>
      </div>
    </div>
  );
};

export  {ForgotPassword};
