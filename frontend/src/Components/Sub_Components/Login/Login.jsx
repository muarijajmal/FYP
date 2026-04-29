import React, { useState } from "react";
import "./Login.css";
import { Link, useNavigate } from "react-router-dom";
import { LogIn, Eye, EyeOff, Sparkles } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import axios from "axios";
import { backend_Url } from "../../../../Config";
import { toast } from "react-toastify";

// Zod validation schema
const loginSchema = z.object({
  role: z.enum(["client", "seller", "employee", "candidate", "admin"]),
  email: z.string().email("Please enter a valid email address"),
  password: z.string().min(1, "Password is required"),
  rememberMe: z.boolean().optional(),
});

const Login = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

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
  ];

  const onSubmit = async (data) => {
    try {
      const res = await axios.post(`${backend_Url}/api/login/login`, data);
      console.log("data for backend", data);

      if (data.email && data.password) {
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
          // case "admin":
          //   navigate("/admin/dashboard");
          //   break;
          case "candidate":
            navigate("/jobs");
            break;
          default:
            navigate("/");
        }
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
    <main className="login-page">
      {/* LEFT SIDE BRANDING */} 
      <aside className="login-branding">
        <div className="overlay"></div>
        <div className="branding-content">
          <header className="brand-logo">
            <Sparkles size={40} />
            <h1>CleanHub</h1>
          </header>

          <h2>Welcome Back</h2>

          <p>
            Sign in to access your dashboard and manage your services, bookings
            and opportunities.
          </p>

          <ul className="brand-features">
            <li>
              <span className="tick">✓</span>
              Manage your account and services
            </li>

            <li>
              <span className="tick">✓</span>
              Track orders and bookings
            </li>

            <li>
              <span className="tick">✓</span>
              Connect with opportunities
            </li>
          </ul>
        </div>
      </aside>

      {/* LOGIN FORM AREA */}
      <section className="login-section">
        <header className="login-header">
          <h2>Log In</h2>
          <p>Enter your credentials to continue</p>
        </header>

        <form className="login-form" onSubmit={handleSubmit(onSubmit)}>
          {/* ROLE */}
          <label htmlFor="role">I am a</label>

          <select id="role" {...register("role")}>
            {roles.map((r) => (
              <option key={r.value} value={r.value}>
                {r.label}
              </option>
            ))}
          </select>
          {errors.role && (
            <span className="error-message">{errors.role.message}</span>
          )}

          {/* EMAIL */}
          <label htmlFor="email">Email Address</label>

          <input
            id="email"
            type="email"
            placeholder="you@example.com"
            {...register("email")}
          />
          {errors.email && (
            <span className="error-message">{errors.email.message}</span>
          )}

          {/* PASSWORD */}
          <label htmlFor="password">Password</label>

          <div className="password-field">
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              {...register("password")}
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
          {errors.password && (
            <span className="error-message">{errors.password.message}</span>
          )}

          {/* OPTIONS */}
          <div className="login-options">
            <label className="remember">
              <input type="checkbox" {...register("rememberMe")} />
              Remember me
            </label>

            <Link to="/forgetpassword">Forgot password?</Link>
          </div>

          {/* SUBMIT */}
          <button type="submit" className="login-btn">
            <LogIn size={18} />
            Log In
          </button>
        </form>

        {/* LINKS */}
        <nav className="login-links">
          <p>
            Don't have an account?
            <Link to="/signup"> Create Account</Link>
          </p>

          <Link to="/">← Back to Home</Link>
        </nav>
      </section>
    </main>
  );
};

export { Login };
