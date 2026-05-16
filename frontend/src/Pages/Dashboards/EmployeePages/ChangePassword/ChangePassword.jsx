import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Lock, Eye, EyeOff, ShieldCheck } from "lucide-react";
import "./ChangePassword.css";

const passwordSchema = z
  .object({
    currentPassword: z.string().min(6, "Invalid password"),
    newPassword: z.string().min(6, "Password must be at least 8 characters"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  });

const ChangePassword = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(passwordSchema),
  });

  const onSubmit = async (data) => {
  try {
      // BACKEND INTEGRATION POINT
      
      console.log("Updating Password:", data);
      await new Promise((resolve) => setTimeout(resolve, 1500));
      alert("Password updated successfully!");
      return;
  } catch (error) {
    
  }
  };

  return (
    <div className="security-page">
      <div className="page-header">
        <h1>Account Security</h1>
        <p>Ensure your account remains safe using a strong password.</p>
      </div>

      <div className="security-card">
        <div className="card-intro">
          <div className="shield-icon">
            <ShieldCheck size={32} />
          </div>
          <div>
            <h2>Update Password</h2>
            <p>Your password should be at least 8 characters long.</p>
          </div>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="password-form">
          <div className="input-field">
            <label>Current Password</label>
            <div className="input-with-icon">
              <Lock size={16} />
              <input type="password" {...register("currentPassword")} />
            </div>
            {errors.currentPassword && (
              <span className="error">{errors.currentPassword.message}</span>
            )}
          </div>

          <div className="input-field">
            <label>New Password</label>
            <div className="input-with-icon">
              <Lock size={16} />
              <input type="password" {...register("newPassword")} />
            </div>
            {errors.newPassword && (
              <span className="error">{errors.newPassword.message}</span>
            )}
          </div>

          <div className="input-field">
            <label>Confirm New Password</label>
            <div className="input-with-icon">
              <Lock size={16} />
              <input type="password" {...register("confirmPassword")} />
            </div>
            {errors.confirmPassword && (
              <span className="error">{errors.confirmPassword.message}</span>
            )}
          </div>

          <button type="submit" className="btn-update" disabled={isSubmitting}>
            {isSubmitting ? "Syncing..." : "Update Password"}
          </button>
        </form>
      </div>
    </div>
  );
};

export { ChangePassword };
