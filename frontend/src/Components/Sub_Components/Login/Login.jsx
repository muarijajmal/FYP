import React, { useState } from "react";
import "./Login.css";
import { Link, useNavigate } from "react-router-dom";
import {
  LogIn,
  Eye,
  EyeOff,
  Sparkles,
  ShieldCheck,
  ArrowRight,
  Home,
} from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import axios from "axios";
import { backend_Url } from "../../../../Config";
import { toast } from "react-toastify";
import { useAuth } from "../../../Pages/Contexts/AuthContext";

// Zod validation schema
const loginSchema = z.object({
  role: z.enum(["client", "seller", "employee", "candidate", "admin"]),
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
  password: z.string().min(1, "Password is required"),
  rememberMe: z.boolean().optional(),
});

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      role: "client",
      email: "",
      password: "",
      rememberMe: false,
    },
  });

  const selectedRole = watch("role");

  const roles = [
    { value: "client", label: "Client" },
    { value: "seller", label: "Seller" },
    { value: "employee", label: "Employee" },
    { value: "candidate", label: "Candidate" },
    { value: "admin", label: "Admin" },
  ];

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    try {
      console.log("data for backend", data);

      const user = await login({
        email: data.email,
        password: data.password,
        role: data.role,
      });

      console.log("Login successful, user:", user);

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
          navigate("/jobs");
          break;
        case "admin":
          navigate("/dashboard/admin");
          break;
        default:
          navigate("/");
      }
    } catch (error) {
      toast.error(" Unauthorized login! Redirecting...", {
        position: "top-right",
        autoClose: 2000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        theme: "colored",
      });
    }
  };

  return (
    <main className="elite-login-page">
      {/* Visual Context Side */}
      <aside className="login-visual">
        <div className="visual-background"></div>
        <div className="visual-content">
          <header className="brand-intro">
            <Home size={48} className="text-emerald-400" />
            <div className="logo-text-auth">
              <span>Elite</span>
              <span className="accent">Home</span>
            </div>
          </header>

          <div className="intro-text">
            <h2>Access the Elite Ecosystem</h2>
            <p>
              Sign in to manage your premium services, inventory, and exclusive
              professional opportunities.
            </p>
          </div>

          <ul className="elite-features">
            <li>
              <div className="feature-icon">
                <ShieldCheck size={20} />
              </div>
              <span>Secure Multi-Role Management</span>
            </li>
            <li>
              <div className="feature-icon">
                <Sparkles size={20} />
              </div>
              <span>Premium Resource Dashboard</span>
            </li>
            <li>
              <div className="feature-icon">
                <ArrowRight size={20} />
              </div>
              <span>Real-time Service Tracking</span>
            </li>
          </ul>
        </div>
      </aside>

      {/* Form Side */}
      <section className="login-interface">
        <div className="login-container">
          <header className="interface-header">
            <h2>Login</h2>
            <p>Authenticated access for registered members</p>
          </header>

          <form className="elite-login-form" onSubmit={handleSubmit(onSubmit)}>
            {/* ROLE SELECTOR */}
            <div className="form-group">
              <label htmlFor="role">Institutional Identity</label>
              <select
                id="role"
                {...register("role")}
                className={errors.role ? "error" : ""}
              >
                {roles.map((r) => (
                  <option key={r.value} value={r.value}>
                    {r.label}
                  </option>
                ))}
              </select>
              {errors.role && (
                <span className="error-message">{errors.role.message}</span>
              )}
            </div>

            {/* EMAIL */}
            <div className="form-group">
              <label htmlFor="email">Credential Email</label>
              <input
                id="email"
                type="email"
                placeholder="identity@domain.com"
                {...register("email")}
                className={errors.email ? "error" : ""}
              />
              {errors.email && (
                <span className="error-message">{errors.email.message}</span>
              )}
            </div>

            {/* PASSWORD */}
            <div className="form-group">
              <label htmlFor="password">Security Protocol (Password)</label>
              <div
                className={`password-input-wrapper ${errors.password ? "error" : ""}`}
              >
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  {...register("password")}
                />
                <button
                  type="button"
                  className="toggle-visibility"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {errors.password && (
                <span className="error-message">{errors.password.message}</span>
              )}
            </div>

            {/* OPTIONS */}
            <div className="form-settings">
              <label className="remember-protocol">
                <input type="checkbox" {...register("rememberMe")} />
                <span>Maintain session persistence</span>
              </label>

              <Link to="/forgetpassword">Recover Protocol</Link>
            </div>

            {/* SUBMIT */}
            <button
              type="submit"
              className="login-action-btn"
              disabled={isSubmitting}
            >
              <LogIn size={20} />
              Verify Credentials
            </button>
          </form>

          {/* SECONDARY LINKS */}
          <footer className="interface-footer">
            <p>
              New to the Network?
              <Link to="/signup"> SignUp</Link>
            </p>

            <Link to="/" className="back-link">
              Return to Public Overview
            </Link>
          </footer>
        </div>
      </section>
    </main>
  );
};

export { Login };
