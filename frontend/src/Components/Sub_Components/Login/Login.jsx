import React from "react";
import "./Login.css";
import { Link, useNavigate } from "react-router-dom";
import { LogIn, Eye, EyeOff, Sparkles } from "lucide-react";
import { useState } from "react";

const Login = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("client");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const roles = [
    { value: "client", label: "Client" },
    { value: "seller", label: "Seller" },
    { value: "employee", label: "Employee" },
    { value: "candidate", label: "Candidate" },
    { value: "admin", label: "Admin" },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();

    if (email && password) {
      switch (role) {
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

        <form className="login-form" onSubmit={handleSubmit}>
          {/* ROLE */}
          <label htmlFor="role">I am a</label>

          <select
            id="role"
            value={role}
            onChange={(e) => setRole(e.target.value)}
          >
            {roles.map((r) => (
              <option key={r.value} value={r.value}>
                {r.label}
              </option>
            ))}
          </select>

          {/* EMAIL */}
          <label htmlFor="email">Email Address</label>

          <input
            id="email"
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          {/* PASSWORD */}
          <label htmlFor="password">Password</label>

          <div className="password-field">
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>

          {/* OPTIONS */}
          <div className="login-options">
            <label className="remember">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
              />
              Remember me
            </label>

            <Link to="/forgot-password">Forgot password?</Link>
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
            <Link to="/signup"> Create one</Link>
          </p>

          <Link to="/">← Back to Home</Link>
        </nav>
      </section>
    </main>
  );
};

export { Login };
