import React, { useState } from "react";
import "./Signup.css";
import { Link, useNavigate } from "react-router-dom";
import { UserPlus, Eye, EyeOff, Sparkles, Upload } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import axios from "axios";

// Zod validation schema
const signupSchema = z
  .object({
    role: z.enum(["client", "seller", "employee", "candidate", "admin"]),
    fullName: z
      .string()
      .min(2, "Full name must be at least 2 characters")
      .max(50, "Full name is too long"),
    email: z.string().email("Please enter a valid email address"),
    password: z.string().min(4, "Password must be at least 4 characters"),
    confirmPassword: z.string(),
    storeName: z.string().optional(),
    skills: z.string().optional(),
    secureCode: z.string().optional(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  })
  .refine(
    (data) => {
      if (data.role === "admin") {
        return data.secureCode === "ADMIN2026";
      }
      return true;
    },
    {
      message: "Invalid admin secure code!",
      path: ["secureCode"],
    },
  );

const Signup = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [resumeFile, setResumeFile] = useState(null);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
    setValue,
  } = useForm({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      role: "client",
      fullName: "",
      email: "",
      password: "",
      confirmPassword: "",
      storeName: "",
      skills: "",
      secureCode: "",
    },
  });

  const selectedRole = watch("role");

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

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setResumeFile(e.target.files[0]);
    }
  };

  const onSubmit = async (data) => {
    try {
      const payload = {
        role: data.role,
        fullName: data.fullName,
        email: data.email,
        password: data.password,
        confirmPassword: data.confirmPassword,
        ...(data.role === "seller" && { storeName: data.storeName }),
        ...(data.role === "employee" && { skills: data.skills }),
        ...(data.role === "admin" && { secureCode: data.secureCode }),
      };

      const res = await axios.post(
        "http://localhost:5000/api/signup/",
        payload,
      );

      console.log("Signup Success:", res.data);

      if (res.data.success) {
        switch (data.role) {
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
    } catch (error) {
      console.error("Signup Error:", error.response?.data || error.message);
    }
  };

  // const onSubmit = async (data) => {
  //   try {
  //     const res = await axios.post("http://localhost:5000/api/signup/", {
  //       fullName: data.fullName,
  //       email: data.email,
  //       password: data.password,
  //       storeName: data.storeName,
  //       skills: data.skills,
  //       secureCode: data.secureCode,
  //       confirmPassword: data.confirmPassword,
  //     });

  //     console.log("signup Success:", res?.data);
  //   } catch (error) {
  //     console.error("signup Error:", error);
  //   }

  //   console.log("Form Data:", data);
  //   console.log("Resume File:", resumeFile);

  //   if (data.fullName && data.email && data.password) {
  //     switch (data.role) {
  //       case "seller":
  //         navigate("/seller/dashboard");
  //         break;
  //       case "client":
  //         navigate("/client/dashboard");
  //         break;
  //       case "employee":
  //         navigate("/employee/dashboard");
  //         break;
  //       case "admin":
  //         navigate("/admin/dashboard");
  //         break;
  //       case "candidate":
  //         navigate("/jobs");
  //         break;
  //       default:
  //         navigate("/");
  //     }
  //   }
  // };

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

            <form onSubmit={handleSubmit(onSubmit)} className="signup-form">
              {/* ROLE */}
              <div className="form-group">
                <label>I want to join as</label>

                <div className="role-options">
                  {roles.map((r) => (
                    <label
                      key={r.value}
                      className={`role-card ${
                        selectedRole === r.value ? "active" : ""
                      }`}
                    >
                      <input
                        type="radio"
                        value={r.value}
                        {...register("role")}
                      />

                      <div className="role-info">
                        <span className="role-title">{r.label}</span>
                        <span className="role-desc">{r.description}</span>
                      </div>
                    </label>
                  ))}
                </div>
                {errors.role && (
                  <span className="error-message">{errors.role.message}</span>
                )}
              </div>

              {/* FULL NAME */}
              <div className="form-group">
                <label>Full Name</label>
                <input
                  type="text"
                  placeholder="John Doe"
                  {...register("fullName")}
                />
                {errors.fullName && (
                  <span className="error-message">
                    {errors.fullName.message}
                  </span>
                )}
              </div>

              {/* EMAIL */}
              <div className="form-group">
                <label>Email Address</label>
                <input
                  type="email"
                  placeholder="you@example.com"
                  {...register("email")}
                />
                {errors.email && (
                  <span className="error-message">{errors.email.message}</span>
                )}
              </div>

              {/* SELLER FIELD */}
              {selectedRole === "seller" && (
                <div className="form-group">
                  <label>Store Name</label>
                  <input
                    type="text"
                    placeholder="My Awesome Store"
                    {...register("storeName")}
                  />
                  {errors.storeName && (
                    <span className="error-message">
                      {errors.storeName.message}
                    </span>
                  )}
                </div>
              )}

              {/* EMPLOYEE FIELD */}
              {selectedRole === "employee" && (
                <div className="form-group">
                  <label>Skills</label>
                  <textarea
                    rows="3"
                    placeholder="Deep cleaning, window cleaning..."
                    {...register("skills")}
                  />
                  {errors.skills && (
                    <span className="error-message">
                      {errors.skills.message}
                    </span>
                  )}
                </div>
              )}

              {/* CANDIDATE FIELD */}
              {selectedRole === "candidate" && (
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
              {selectedRole === "admin" && (
                <div className="form-group">
                  <label>Admin Secure Code</label>
                  <input
                    type="password"
                    placeholder="Enter admin code"
                    {...register("secureCode")}
                  />
                  {errors.secureCode && (
                    <span className="error-message">
                      {errors.secureCode.message}
                    </span>
                  )}
                </div>
              )}

              {/* PASSWORD */}
              <div className="form-group">
                <label>Password</label>
                <div className="password-field">
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Create password"
                    {...register("password")}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
                {errors.password && (
                  <span className="error-message">
                    {errors.password.message}
                  </span>
                )}
              </div>

              {/* CONFIRM PASSWORD */}
              <div className="form-group">
                <label>Confirm Password</label>
                <div className="password-field">
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder="Confirm password"
                    {...register("confirmPassword")}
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
                {errors.confirmPassword && (
                  <span className="error-message">
                    {errors.confirmPassword.message}
                  </span>
                )}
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
