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
import { optional, z } from "zod";
import axios from "axios";
import { backend_Url } from "../../../../Config";
// import { useAuth } from "../../../Pages/Contexts/AuthContext";

// Zod validation schema
const signupSchema = z
  .object({
    role: z.enum(["client", "seller", "employee", "admin"]),
    fullName: z
      .string()
      .min(5, "Full name must be at least 5 characters")
      .max(50, "Full name is too long"),
    fatherHusbandName: z
      .string()
      .min(5, "Father/Husband name must be at least 5 characters"),
    cnic: z
      .string()
      .regex(/^\d{5}-\d{7}-\d$/, "CNIC must be in the format 12345-1234567-1"),

    email: z
      .string()
      .email("Please enter a valid email address")
      .refine(
        (email) => {
          const allowedDomains = [
            "gmail.com",
            "yahoo.com",
            "hotmail.com",
            "outlook.com",
            "icloud.com",
            "aol.com",
            "protonmail.com",
            "zoho.com",
            "mail.com",
            "yandex.com",
            "gmx.com",
            "live.com",
            "msn.com",
            "me.com",
            "mac.com",
            "inbox.com",
          ];
          const domain = email.split("@")[1];
          return allowedDomains.includes(domain);
        },
        {
          message:
            "Please use a valid email provider (Gmail, Yahoo, Outlook, etc.)",
        },
      ),
    cnicPhotoFront: z
      .any({
        message: "CNIC Photo is required",
      })
      .optional(),
    photo: z
      .any({
        message: "Profile photo is required",
      })
      .optional(),
    phone: z
      .string()
      .regex(/^\d{4}\d{7}$/, "Phone number must be in the format 03001234567"),
    emphone: z
      .string()
      .regex(
        /^\d{4}\d{7}$/,
        "Emergency phone number must be in the format 03001234567",
      ),
    address: z
      .string()
      .min(10, "Current address must be at least 10 characters"),
    permanentAddress: z
      .string()
      .min(10, "Permanent address must be at least 10 characters"),
    criminalRecord: z.enum(["no", "yes"], {
      errorMap: () => ({
        message: "Please select an option for criminal record",
      }),
    }),
    diseases: z.enum(["no", "yes"], {
      errorMap: () => ({ message: "Please enter an option for diseases" }),
    }),
    password: z
      .string({ message: "Password is required" })
      .min(8, "Password must be at least 8 characters"),
    confirmPassword: z.string({ message: "Please confirm your password" }),
    storeName: z
      .string()

      .optional(),
    storeDescription: z
      .string()

      .optional(),

    skills: z.string().optional(),

    // secureCode: z.string().optional(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

const Signup = () => {
  const navigate = useNavigate();
  // const { signup } = useAuth();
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
      storeDescription: "",
      skills: "",
      fatherHusbandName: "",
      cnic: "",
      photo: null,
      cnicPhotoFront: null,
      phone: "",
      emphone: "",
      address: "",
      permanentAddress: "",
      criminalRecord: "",
      diseases: "",

      // secureCode: "",
    },
  });

  const selectedRole = watch("role");

  const roles = [
    {
      value: "client",
      label: "User",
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
    // {
    //   value: "candidate",
    //   label: "Candidate",
    //   description: "Find job opportunities",
    // },
    // { value: "admin", label: "Admin", description: "Platform management" },
  ];

  const handleFileChange = (fieldName, e) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setValue(fieldName, file);
      console.log(`${fieldName} selected:`, file.name);
    }
  };

  const handleResumeChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setResumeFile(e.target.files[0]);
      console.log("Resume selected:", e.target.files[0].name);
    }
  };

  const onSubmit = async (data) => {
    try {
      console.log("========== FORM SUBMITTED ==========");
      console.log("Form Data:", data);
      console.log("Selected Role:", selectedRole);
      const payload = {
        role: data.role,
        fullName: data.fullName,
        email: data.email,
        password: data.password,
        confirmPassword: data.confirmPassword,
        fatherHusbandName: data.fatherHusbandName,
        cnic: data.cnic,
        phone: data.phone,
        emphone: data.emphone,
        currentAddress: data.address,
        permanentAddress: data.permanentAddress,
        criminalRecord: data.criminalRecord,
        diseases: data.diseases,
        cnicPhotoFront: data.cnicPhotoFront,
        photo: data.photo,
        ...(data.role === "seller" && { storeName: data.storeName }),
        ...(data.role === "employee" && { skills: data.skills }),
        // ...(data.role === "admin" && { secureCode: data.secureCode }),
      };

      console.log("Payload for signup:", payload);

      const formData = new FormData();
      for (const key in payload) {
        formData.append(key, payload[key]);
      }

      if (resumeFile) {
        formData.append("resume", resumeFile);
      }
      if (payload.photo) {
        formData.append("photo", payload.photo);
      }
      if (payload.cnicPhotoFront) {
        formData.append("cnicPhotoFront", payload.cnicPhotoFront);
      }

      const res = await axios.post(`${backend_Url}/api/signup`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      console.log("Response:", res.data);

      if (res.data.success) {
        localStorage.setItem("token", res.data.token);
        alert("✅ Account created successfully!");
        navigate("/login");
      }

      // const user = await signup(payload);

      // console.log("data for backend", user);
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
          case "admin":
            navigate("/dashboard/admin");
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

            <form
              onSubmit={handleSubmit(onSubmit, (errors) => {
                console.log("========== FORM VALIDATION ERRORS ==========");
                console.log("Errors:", errors);
                alert("Please fill all required fields correctly");
              })}
              className="elite-form"
            >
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
                  <input type="text" {...register("fullName")} />
                  {errors.fullName && (
                    <span className="error-tip">{errors.fullName.message}</span>
                  )}
                </div>
                <div className="input-group">
                  <label>Father/Husband Name</label>
                  <input type="text" {...register("fatherHusbandName")} />
                  {errors.fatherHusbandName && (
                    <span className="error-tip">
                      {errors.fatherHusbandName.message}
                    </span>
                  )}
                </div>

                <div className="input-group">
                  <label>Email</label>
                  <input
                    type="email"
                    placeholder="name@domain.com"
                    {...register("email")}
                  />
                  {errors.email && (
                    <span className="error-tip">{errors.email.message}</span>
                  )}
                </div>
                <div className="input-group">
                  <label>CNIC Number</label>
                  <input
                    type="text"
                    placeholder="e.g. 35202-1234567-8"
                    {...register("cnic")}
                  />
                  {errors.cnic && (
                    <span className="error-tip">{errors.cnic.message}</span>
                  )}
                </div>
                <div className="input-group">
                  <label>Photo</label>
                  <input
                    type="file"
                    placeholder="Upload Profile Picture"
                    {...register("photo")}
                    onChange={(e) => handleFileChange("photo", e)}
                  />
                  {errors.photo && (
                    <span className="error-tip">{errors.photo.message}</span>
                  )}
                </div>
                <div className="input-group">
                  <label>CNIC Photo(Front)</label>
                  <input
                    type="file"
                    placeholder="Upload CNIC Photo"
                    {...register("cnicPhotoFront")}
                    onChange={(e) => handleFileChange("cnicPhotoFront", e)}
                  />
                  {errors.cnicPhotoFront && (
                    <span className="error-tip">
                      {errors.cnicPhotoFront.message}
                    </span>
                  )}
                </div>
                <div className="input-group">
                  <label>Phone Number</label>
                  <input
                    type="text"
                    placeholder="e.g. 0300-1234567"
                    {...register("phone")}
                  />
                  {errors.phone && (
                    <span className="error-tip">{errors.phone.message}</span>
                  )}
                </div>
                <div className="input-group">
                  <label>Emergency Contact</label>
                  <input
                    type="text"
                    placeholder="e.g. 0300-1234567"
                    {...register("emphone")}
                  />
                  {errors.emphone && (
                    <span className="error-tip">{errors.emphone.message}</span>
                  )}
                </div>
                <div className="input-group">
                  <label>Current Address</label>
                  <input
                    type="text"
                    placeholder="e.g. 123 Main Street, City"
                    {...register("address")}
                  />
                  {errors.address && (
                    <span className="error-tip">{errors.address.message}</span>
                  )}
                </div>
                <div className="input-group">
                  <label>Permanent Address</label>
                  <input
                    type="text"
                    placeholder="e.g. 123 Main Street, City"
                    {...register("permanentAddress")}
                  />
                  {errors.permanentAddress && (
                    <span className="error-tip">
                      {errors.permanentAddress.message}
                    </span>
                  )}
                </div>
                <div className="input-group">
                  <label>Criminal Record</label>
                  <input
                    type="text"
                    placeholder="e.g. No Criminal Record"
                    {...register("criminalRecord")}
                  />
                  {errors.criminalRecord && (
                    <span className="error-tip">
                      {errors.criminalRecord.message}
                    </span>
                  )}
                </div>
                <div className="input-group">
                  <label>Any Diseases</label>
                  <input
                    type="text"
                    placeholder="e.g. No Chronic Diseases"
                    {...register("diseases")}
                  />
                  {errors.diseases && (
                    <span className="error-tip">{errors.diseases.message}</span>
                  )}
                </div>

                {selectedRole === "seller" && (
                  <>
                    <div className="input-group full-width">
                      <label>Product Name</label>
                      <input
                        type="text"
                        placeholder="e.g. Handcrafted Wooden Bowl"
                        {...register("storeName")}
                      />
                    </div>
                    <div className="input-group full-width">
                      <label>Product Description</label>
                      <input
                        type="text"
                        placeholder="e.g. A beautiful handcrafted wooden bowl made from sustainable oak. ."
                        {...register("storeDescription")}
                      />
                    </div>
                  </>
                )}

                <div className="input-group">
                  <label>Password</label>
                  <div className="password-wrapper">
                    <input
                      type={showPassword ? "text" : "password"}
                      {...register("password")}
                    />
                    {errors.password && (
                      <span className="error-tip">
                        {errors.password.message}
                      </span>
                    )}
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
                    {errors.confirmPassword && (
                      <span className="error-tip">
                        {errors.confirmPassword.message}
                      </span>
                    )}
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

              {selectedRole === "employee" && (
                <div className="resume-section">
                  <label className="section-label">
                    Professional Summary (Resume)
                  </label>
                  <div className="upload-zone">
                    <input
                      type="file"
                      id="resume-upload"
                      onChange={handleResumeChange}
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
