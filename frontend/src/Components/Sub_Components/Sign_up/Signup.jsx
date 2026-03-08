import React, { useState } from "react";
import "./Signupp.css";
import { Link, useNavigate } from "react-router-dom";
import { UserPlus, Eye, EyeOff, Sparkles, Upload } from "lucide-react";
import { useForm } from "react-hook-form";
import { required } from "zod/v4-mini";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

// const fromSchema = z.object({
//   name: z
//     .string()
//     .min(3, "minimum length should be 3")
//     .max(20, "maximim length should be 3"),
//   email: z.email("email is invalid"),
// });

const Signup = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "client",
    storeName: "",
    skills: "",
    secureCode: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [resumeFile, setResumeFile] = useState(null);

  const roles = [
    {
      value: "client",
      label: "Client",
      description: "Book cleaning services and shop products",
    },
    {
      value: "seller",
      label: "Seller",
      description: "Sell your homemade products",
    },
    {
      value: "employee",
      label: "Employee",
      description: "Provide cleaning services",
    },
    {
      value: "candidate",
      label: "Candidate",
      description: "Find job opportunities",
    },
    { value: "admin", label: "Admin", description: "Platform management" },
  ];

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setResumeFile(e.target.files[0]);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    if (formData.role === "admin" && formData.secureCode !== "ADMIN2026") {
      alert("Invalid admin secure code!");
      return;
    }

    if (formData.fullName && formData.email && formData.password) {
      switch (formData.role) {
        case "seller":
          navigate("/seller/dashboard");
          break;

        case "client":
          navigate("/client/dashboard");
          break;

        case "employee":
          navigate("/employee/dashboard");
          break;

        case "admin":
          navigate("/admin/dashboard");
          break;

        case "candidate":
          navigate("/jobs");
          break;

        default:
          navigate("/");
      }
    }
  };

  return (
    <>
      <main className="signup-page">
        {/* LEFT SIDE */}
        <section className="signup-branding">
          <div className="overlay"></div>

          <div className="branding-content">
            <header className="brand-logo">
              <Sparkles size={48} />
              <h1>CleanHub</h1>
            </header>

            <h2>Join CleanHub Today!</h2>

            <p>
              Create your account and start your journey with our comprehensive
              platform for cleaning services, jobs, and marketplace.
            </p>

            <ul className="brand-features">
              <li>
                <span className="tick">✓</span>
                Access all platform features
              </li>

              <li>
                <span className="tick">✓</span>
                Personalized dashboard
              </li>

              <li>
                <span className="tick">✓</span>
                Connect and grow your business
              </li>
            </ul>
          </div>
        </section>

        {/* RIGHT SIDE */}
        <section className="signup-form-section">
          <div className="form-container">
            <header className="form-header">
              <div className="mobile-logo">
                <Sparkles size={32} />
                <span>CleanHub</span>
              </div>

              <h2>Create Account</h2>
              <p>Fill in your details to get started</p>
            </header>

            <form onSubmit={handleSubmit} className="signup-form">
              {/* ROLE */}
              <div className="form-group">
                <label>I want to join as</label>

                <div className="role-options">
                  {roles.map((r) => (
                    <label
                      key={r.value}
                      className={`role-card ${
                        formData.role === r.value ? "active" : ""
                      }`}
                    >
                      <input
                        type="radio"
                        name="role"
                        value={r.value}
                        checked={formData.role === r.value}
                        onChange={handleInputChange}
                      />

                      <div className="role-info">
                        <span className="role-title">{r.label}</span>
                        <span className="role-desc">{r.description}</span>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              {/* FULL NAME */}
              <div className="form-group">
                <label>Full Name</label>

                <input
                  type="text"
                  name="fullName"
                  placeholder="John Doe"
                  value={formData.fullName}
                  onChange={handleInputChange}
                  required
                />
              </div>

              {/* EMAIL */}
              <div className="form-group">
                <label>Email Address</label>

                <input
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                />
              </div>

              {/* SELLER FIELD */}
              {formData.role === "seller" && (
                <div className="form-group">
                  <label>Store Name</label>

                  <input
                    type="text"
                    name="storeName"
                    placeholder="My Awesome Store"
                    value={formData.storeName}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              )}

              {/* EMPLOYEE FIELD */}
              {formData.role === "employee" && (
                <div className="form-group">
                  <label>Skills</label>

                  <textarea
                    name="skills"
                    rows="3"
                    placeholder="Deep cleaning, window cleaning..."
                    value={formData.skills}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              )}

              {/* CANDIDATE FIELD */}
              {formData.role === "candidate" && (
                <div className="form-group">
                  <label>Resume (Optional)</label>

                  <div className="file-upload">
                    <input
                      type="file"
                      accept=".pdf,.doc,.docx"
                      onChange={handleFileChange}
                    />

                    <div className="upload-box">
                      <Upload size={20} />

                      <span>
                        {resumeFile ? resumeFile.name : "Upload Resume"}
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {/* ADMIN FIELD */}
              {formData.role === "admin" && (
                <div className="form-group">
                  <label>Admin Secure Code</label>

                  <input
                    type="password"
                    name="secureCode"
                    placeholder="Enter admin code"
                    value={formData.secureCode}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              )}

              {/* PASSWORD */}
              <div className="form-group">
                <label>Password</label>

                <div className="password-field">
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="Create password"
                    value={formData.password}
                    onChange={handleInputChange}
                    required
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
              </div>

              {/* CONFIRM PASSWORD */}
              <div className="form-group">
                <label>Confirm Password</label>

                <div className="password-field">
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    name="confirmPassword"
                    placeholder="Confirm password"
                    value={formData.confirmPassword}
                    onChange={handleInputChange}
                    required
                  />

                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  >
                    {showConfirmPassword ? (
                      <EyeOff size={20} />
                    ) : (
                      <Eye size={20} />
                    )}
                  </button>
                </div>
              </div>

              {/* SUBMIT */}
              <button type="submit" className="signup-btn">
                <UserPlus size={20} />
                Create Account
              </button>
            </form>

            <p className="login-link">
              Already have an account?
              <Link to="/login"> Sign in</Link>
            </p>

            <div className="back-home">
              <Link to="/">← Back to Home</Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
};

export { Signup };
