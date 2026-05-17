import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Lock, ShieldCheck, Eye, EyeOff } from "lucide-react";
import axios from "axios";

import { toast } from "react-toastify";
import "./ChangePassword.css";
import { backend_Url } from "../../../../../Config";

// ✅ Zod validation
const passwordSchema = z
  .object({
    currentPassword: z.string().min(1, "Current password is required"),
    newPassword: z.string().min(4, "Password must be at least 4 characters"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  });

const ChangePassword = () => {
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const getToken = () => localStorage.getItem("token");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(passwordSchema),
  });

  // ✅ STEP 1: Real backend call
  const onSubmit = async (data) => {
    try {
      const token = getToken();
      if (!token) {
        toast.error("Please login first");
        return;
      }

      // ✅ STEP 2: API call
      const res = await axios.put(
        `${backend_Url}/api/change-password`,
        {
          currentPassword: data.currentPassword,
          newPassword: data.newPassword,
        },
        {
          headers: { "x-auth-token": token },
        },
      );

      // ✅ STEP 3: Success handling
      if (res.data.success) {
        toast.success("Password changed successfully! 🔒");
        reset(); // Clear form
      }
    } catch (error) {
      // ✅ STEP 4: Error handling
      console.error("Change password error:", error);
      const errorMsg =
        error.response?.data?.message || "Failed to change password";
      toast.error(errorMsg);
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
            <p>Your password should be at least 6 characters long.</p>
          </div>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="password-form">
          {/* Current Password */}
          <div className="input-field">
            <label>Current Password</label>
            <div className="input-with-icon">
              <Lock size={16} />
              <input
                type={showCurrent ? "text" : "password"}
                placeholder="Enter current password"
                {...register("currentPassword")}
              />
              <button
                type="button"
                className="toggle-visibility"
                onClick={() => setShowCurrent(!showCurrent)}
              >
                {showCurrent ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
            {errors.currentPassword && (
              <span className="error">{errors.currentPassword.message}</span>
            )}
          </div>

          {/* New Password */}
          <div className="input-field">
            <label>New Password</label>
            <div className="input-with-icon">
              <Lock size={16} />
              <input
                type={showNew ? "text" : "password"}
                placeholder="Enter new password (min 6 characters)"
                {...register("newPassword")}
              />
              <button
                type="button"
                className="toggle-visibility"
                onClick={() => setShowNew(!showNew)}
              >
                {showNew ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
            {errors.newPassword && (
              <span className="error">{errors.newPassword.message}</span>
            )}
          </div>

          {/* Confirm Password */}
          <div className="input-field">
            <label>Confirm New Password</label>
            <div className="input-with-icon">
              <Lock size={16} />
              <input
                type={showConfirm ? "text" : "password"}
                placeholder="Re-enter new password"
                {...register("confirmPassword")}
              />
              <button
                type="button"
                className="toggle-visibility"
                onClick={() => setShowConfirm(!showConfirm)}
              >
                {showConfirm ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
            {errors.confirmPassword && (
              <span className="error">{errors.confirmPassword.message}</span>
            )}
          </div>

          {/* Submit Button */}
          <button type="submit" className="btn-update" disabled={isSubmitting}>
            {isSubmitting ? (
              <>
                <span className="spinner"></span>
                Updating...
              </>
            ) : (
              "Update Password"
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export { ChangePassword };
