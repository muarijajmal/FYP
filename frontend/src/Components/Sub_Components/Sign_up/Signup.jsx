import React, { useState } from "react";
import "./Signup.css";
import { Link, useNavigate } from "react-router-dom";
import {
  UserPlus,
  Eye,
  EyeOff,
  Sparkles,
  Upload,
  ShieldCheck,
  ArrowRight,
  Home,
  User,
  Store,
  Briefcase,
  Users,
} from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import axios from "axios";
import { backend_Url } from "../../../../Config";
import { useAuth } from "../../../Pages/Contexts/AuthContext";

// Zod validation schema
const signupSchema = z
  .object({
    role: z.enum(["client", "seller", "employee", "candidate" ]),
    fullName: z
      .string()
      .min(2, "Full name must be at least 2 characters")
      .max(50, "Full name is too long"),
    email: z.string().email("Please enter a valid email address"),
    password: z.string().min(4, "Password must be at least 4 characters"),
    confirmPassword: z.string(),
    storeName: z.string().optional(),
    skills: z.string().optional(),
    // secureCode: z.string().optional(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

const Signup = () => {
  const navigate = useNavigate();
  const { signup } = useAuth();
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
    // { value: "admin", label: "Admin", description: "Platform management" },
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
        // ...(data.role === "admin" && { secureCode: data.secureCode }),
      };

      const user = await signup(payload);

      console.log("data for backend", user);
      setTimeout(() => {
        switch (data.role) {
          case "seller":
            navigate("/dashboard/seller");
            break;
          case "client":
            navigate("/dashboard/client");
            break;
          case "employee":
            navigate("/dashboard/employee");
            break;
          case "candidate":
            navigate("/dashboard/jobs");
            break;
          default:
            navigate("/");
        }
      }, 1000);
    } catch (error) {
      console.error("Signup Error:", error.response?.data || error.message);
    }
  };

  return (
    <>
      <main className="elite-signup-page">
        {/* Visual Side */}
        <section className="signup-showcase">
          <div className="showcase-overlay"></div>
          <div className="showcase-content">
            <header className="brand-header-auth">
              <div className="logo-box-auth">
                <Home size={28} />
              </div>
              <div className="logo-text-auth">
                <span>Elite</span>
                <span className="accent">Home</span>
              </div>
            </header>

            <div className="value-proposition">
              <h2>The Standard of Excellence</h2>
              <p>
                Join the premier network for elite household management and
                verified professional placements.
              </p>

              <div className="trust-badges">
                <div className="badge">
                  <ShieldCheck size={20} />
                  <span>Verified Partners</span>
                </div>
                <div className="badge">
                  <Sparkles size={20} />
                  <span>Premium Quality</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Form Side */}
        <section className="signup-interaction">
          <div className="signup-card">
            <header className="card-header">
              <h1>Create Account</h1>
              <p>Select your identity within the EliteHome platform</p>
            </header>

            <form onSubmit={handleSubmit(onSubmit)} className="elite-form">
              <div className="role-selector">
                <label className="section-label">Select Your Identity</label>
                <div className="role-grid">
                  {roles.map((r) => (
                    <label
                      key={r.value}
                      className={`role-item ${selectedRole === r.value ? "active" : ""}`}
                    >
                      <input
                        type="radio"
                        value={r.value}
                        {...register("role")}
                      />
                      <div className="role-icon-box">{r.icon}</div>
                      <div className="role-meta">
                        <span className="role-title">{r.label}</span>
                        <span className="role-desc">{r.description}</span>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              <div className="fields-grid">
                <div className="input-group">
                  <label>Legal Full Name</label>
                  <input
                    type="text"
                    placeholder="e.g. Sebastian Vael"
                    {...register("fullName")}
                  />
                  {errors.fullName && (
                    <span className="error-tip">{errors.fullName.message}</span>
                  )}
                </div>

                <div className="input-group">
                  <label>Corporate/Personal Email</label>
                  <input
                    type="email"
                    placeholder="name@domain.com"
                    {...register("email")}
                  />
                  {errors.email && (
                    <span className="error-tip">{errors.email.message}</span>
                  )}
                </div>

                {selectedRole === "seller" && (
                  <div className="input-group full-width">
                    <label>Luxury Brand/Store Name</label>
                    <input
                      type="text"
                      placeholder="The Curated Collection"
                      {...register("storeName")}
                    />
                  </div>
                )}

                <div className="input-group">
                  <label>Security Password</label>
                  <div className="password-wrapper">
                    <input
                      type={showPassword ? "text" : "password"}
                      {...register("password")}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </div>

                <div className="input-group">
                  <label>Verify Password</label>
                  <div className="password-wrapper">
                    <input
                      type={showConfirmPassword ? "text" : "password"}
                      {...register("confirmPassword")}
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setShowConfirmPassword(!showConfirmPassword)
                      }
                    >
                      {showConfirmPassword ? (
                        <EyeOff size={18} />
                      ) : (
                        <Eye size={18} />
                      )}
                    </button>
                  </div>
                </div>
              </div>

              {selectedRole === "candidate" && (
                <div className="resume-section">
                  <label className="section-label">
                    Professional Dossier (Resume)
                  </label>
                  <div className="upload-zone">
                    <input
                      type="file"
                      id="resume-upload"
                      onChange={handleFileChange}
                    />
                    <label htmlFor="resume-upload" className="upload-trigger">
                      <Upload size={20} />
                      <span>
                        {resumeFile
                          ? resumeFile.name
                          : "Select PDF/Word Document"}
                      </span>
                    </label>
                  </div>
                </div>
              )}

              <button type="submit" className="submit-action">
                <span>Generate Profile</span>
                <ArrowRight size={20} />
              </button>
            </form>

            <footer className="card-footer">
              <p>
                Already Registered? <Link to="/login">Access Portal</Link>
              </p>
              <Link to="/" className="home-link">
                Return to Dashboard
              </Link>
            </footer>
          </div>
        </section>
      </main>
    </>
  );
};

export { Signup };
