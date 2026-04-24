import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useParams, useNavigate } from "react-router-dom";
// import axios from 'axios';
// import toast from 'react-hot-toast';
import "./ResetPassword.css";

const resetPasswordSchema = z
  .object({
    password: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
      .regex(/[a-z]/, "Password must contain at least one lowercase letter")
      .regex(/[0-9]/, "Password must contain at least one number"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  });

const ResetPassword = () => {
  const { token } = useParams();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm({
    resolver: zodResolver(resetPasswordSchema),
  });

  const password = watch("password");

  //   const onSubmit = async (data) => {
  //     setIsLoading(true);
  //     try {
  //       const response = await axios.post(
  //         `${process.env.REACT_APP_API_URL}/api/auth/reset-password/${token}`,
  //         { password: data.password }
  //       );

  //       if (response.data.success) {
  //         toast.success('Password reset successful! Please login');
  //         setTimeout(() => navigate('/login'), 2000);
  //       }
  //     } catch (error) {
  //       const message = error.response?.data?.message || 'Failed to reset password';
  //       toast.error(message);
  //     } finally {
  //       setIsLoading(false);
  //     }
  //   };

  return (
    <div className="reset-password-container">
      <div className="reset-password-card">
        <div className="card-header">
          <h2>Reset Password</h2>
          <p>Create your new password</p>
        </div>

        <form onSubmit={handleSubmit} className="reset-password-form">
          <div className="form-group">
            <label htmlFor="password">New Password</label>
            <div className="password-input-wrapper">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter new password"
                className={`form-input ${errors.password ? "error" : ""}`}
                {...register("password")}
              />
              <button
                type="button"
                className="toggle-password"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
            {errors.password && (
              <span className="error-message">{errors.password.message}</span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="confirmPassword">Confirm Password</label>
            <input
              id="confirmPassword"
              type="password"
              placeholder="Confirm new password"
              className={`form-input ${errors.confirmPassword ? "error" : ""}`}
              {...register("confirmPassword")}
            />
            {errors.confirmPassword && (
              <span className="error-message">
                {errors.confirmPassword.message}
              </span>
            )}
          </div>

          {password && password.length > 0 && (
            <div className="password-strength">
              <div className="strength-meter">
                <div
                  className={`strength-bar ${
                    password.length >= 8 &&
                    /[A-Z]/.test(password) &&
                    /[a-z]/.test(password) &&
                    /[0-9]/.test(password)
                      ? "strong"
                      : password.length >= 6
                        ? "medium"
                        : "weak"
                  }`}
                  style={{
                    width: `${Math.min((password.length / 12) * 100, 100)}%`,
                  }}
                ></div>
              </div>
              <p className="strength-text">
                {password.length >= 8 &&
                /[A-Z]/.test(password) &&
                /[a-z]/.test(password) &&
                /[0-9]/.test(password)
                  ? "Strong password ✓"
                  : password.length >= 6
                    ? "Medium password"
                    : "Weak password"}
              </p>
            </div>
          )}

          <button type="submit" className="reset-button" disabled={isLoading}>
            {isLoading ? (
              <span className="loading-spinner"></span>
            ) : (
              "Reset Password"
            )}
          </button>
        </form>

        <div className="card-footer">
          <a href="/login" className="back-to-login">
            ← Back to Login
          </a>
        </div>
      </div>
    </div>
  );
};

export  {ResetPassword};
