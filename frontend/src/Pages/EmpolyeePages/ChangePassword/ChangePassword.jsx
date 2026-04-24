// ChangePassword.jsx
import React, { useState } from "react";
import { Eye, EyeOff, Lock, Key, Shield, CheckCircle, XCircle } from "lucide-react";
import "./ChangePassword.css";

const ChangePassword = () => {
  const [formData, setFormData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: ""
  });
  
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // Password strength validation
  const [passwordStrength, setPasswordStrength] = useState({
    hasLength: false,
    hasUpperCase: false,
    hasLowerCase: false,
    hasNumber: false,
    hasSpecialChar: false
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
    
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: ""
      });
    }
    
    // Check password strength for new password
    if (name === "newPassword") {
      validatePasswordStrength(value);
    }
  };

  const validatePasswordStrength = (password) => {
    setPasswordStrength({
      hasLength: password.length >= 8,
      hasUpperCase: /[A-Z]/.test(password),
      hasLowerCase: /[a-z]/.test(password),
      hasNumber: /[0-9]/.test(password),
      hasSpecialChar: /[!@#$%^&*(),.?":{}|<>]/.test(password)
    });
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.currentPassword) {
      newErrors.currentPassword = "Current password is required";
    }
    
    if (!formData.newPassword) {
      newErrors.newPassword = "New password is required";
    } else if (formData.newPassword.length < 8) {
      newErrors.newPassword = "Password must be at least 8 characters";
    } else if (!passwordStrength.hasUpperCase || !passwordStrength.hasNumber) {
      newErrors.newPassword = "Password must contain uppercase letter and number";
    }
    
    if (!formData.confirmPassword) {
      newErrors.confirmPassword = "Please confirm your password";
    } else if (formData.newPassword !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }
    
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate form
    const newErrors = validateForm();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    
    // Simulate API call
    setIsLoading(true);
    setSuccessMessage("");
    
    setTimeout(() => {
      setIsLoading(false);
      setSuccessMessage("Password updated successfully!");
      
      // Clear form after successful update
      setFormData({
        currentPassword: "",
        newPassword: "",
        confirmPassword: ""
      });
      setErrors({});
      
      // Clear success message after 3 seconds
      setTimeout(() => {
        setSuccessMessage("");
      }, 3000);
    }, 1500);
  };

  const toggleShowPassword = () => {
    setShowPassword(!showPassword);
  };

  const getPasswordStrengthScore = () => {
    const strength = Object.values(passwordStrength).filter(Boolean).length;
    if (strength <= 2) return { label: "Weak", color: "#ef4444", width: "33%" };
    if (strength <= 3) return { label: "Medium", color: "#f59e0b", width: "66%" };
    if (strength >= 4) return { label: "Strong", color: "#10b981", width: "100%" };
    return { label: "Very Weak", color: "#dc2626", width: "25%" };
  };

  const passwordStrengthScore = getPasswordStrengthScore();

  return (
    <main className="change-password-page">
      <div className="change-password-container">
        <section className="change-password-card">
          <header className="card-header">
            <div className="header-icon">
              <Shield size={32} />
            </div>
            <h2>Change Password</h2>
            <p>Secure your account with a strong password</p>
          </header>

          {successMessage && (
            <div className="success-message">
              <CheckCircle size={18} />
              <span>{successMessage}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="change-password-form">
            <div className="form-group">
              <label htmlFor="currentPassword">
                <Lock size={16} />
                Current Password
              </label>
              <div className="input-wrapper">
                <input
                  type={showPassword ? "text" : "password"}
                  id="currentPassword"
                  name="currentPassword"
                  value={formData.currentPassword}
                  onChange={handleChange}
                  placeholder="Enter current password"
                  className={errors.currentPassword ? "error" : ""}
                />
              </div>
              {errors.currentPassword && (
                <span className="error-message">{errors.currentPassword}</span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="newPassword">
                <Key size={16} />
                New Password
              </label>
              <div className="input-wrapper">
                <input
                  type={showPassword ? "text" : "password"}
                  id="newPassword"
                  name="newPassword"
                  value={formData.newPassword}
                  onChange={handleChange}
                  placeholder="Enter new password"
                  className={errors.newPassword ? "error" : ""}
                />
              </div>
              {errors.newPassword && (
                <span className="error-message">{errors.newPassword}</span>
              )}
              
              {/* Password Strength Indicator */}
              {formData.newPassword && (
                <div className="password-strength">
                  <div className="strength-bar">
                    <div 
                      className="strength-fill"
                      style={{ 
                        width: passwordStrengthScore.width,
                        backgroundColor: passwordStrengthScore.color
                      }}
                    ></div>
                  </div>
                  <div className="strength-label" style={{ color: passwordStrengthScore.color }}>
                    Password Strength: {passwordStrengthScore.label}
                  </div>
                  <div className="strength-requirements">
                    <p className={passwordStrength.hasLength ? "valid" : "invalid"}>
                      {passwordStrength.hasLength ? "✓" : "○"} At least 8 characters
                    </p>
                    <p className={passwordStrength.hasUpperCase ? "valid" : "invalid"}>
                      {passwordStrength.hasUpperCase ? "✓" : "○"} Uppercase letter
                    </p>
                    <p className={passwordStrength.hasLowerCase ? "valid" : "invalid"}>
                      {passwordStrength.hasLowerCase ? "✓" : "○"} Lowercase letter
                    </p>
                    <p className={passwordStrength.hasNumber ? "valid" : "invalid"}>
                      {passwordStrength.hasNumber ? "✓" : "○"} Number
                    </p>
                    <p className={passwordStrength.hasSpecialChar ? "valid" : "invalid"}>
                      {passwordStrength.hasSpecialChar ? "✓" : "○"} Special character
                    </p>
                  </div>
                </div>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="confirmPassword">
                <Key size={16} />
                Confirm Password
              </label>
              <div className="input-wrapper">
                <input
                  type={showPassword ? "text" : "password"}
                  id="confirmPassword"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="Confirm new password"
                  className={errors.confirmPassword ? "error" : ""}
                />
              </div>
              {errors.confirmPassword && (
                <span className="error-message">{errors.confirmPassword}</span>
              )}
            </div>

            <div className="form-options">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  checked={showPassword}
                  onChange={toggleShowPassword}
                />
                <span>Show Password</span>
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </label>
            </div>

            <div className="form-actions">
              <button 
                type="submit" 
                className="update-btn"
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <span className="spinner"></span>
                    Updating...
                  </>
                ) : (
                  "Update Password"
                )}
              </button>
            </div>
          </form>

          <div className="password-tips">
            <h4>Password Tips:</h4>
            <ul>
              <li>Use at least 8 characters</li>
              <li>Include uppercase and lowercase letters</li>
              <li>Add numbers and special characters</li>
              <li>Avoid common words or personal information</li>
            </ul>
          </div>
        </section>
      </div>
    </main>
  );
};

export { ChangePassword };