import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Sparkles, Menu, X, User, Lock, Briefcase } from "lucide-react";
import "./JobNavbar.css";

const JobNavbar = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <>
      <header className="job-navbar" id="jobtop">
        <div className="job-navbar-container">
          <div className="logo">
            <Link to="/">
              <div className="logo-icon">
                <Sparkles size={24} />
              </div>
              <span>EliteHome</span>
            </Link>
          </div>

          <nav className="nav-links">
            <Link to="/jobs" className="nav-link">
              Marketplace
            </Link>
            <Link to="/jobs/candidates" className="nav-link">
              Talent
            </Link>
            <Link to="/dashboard/employee" className="nav-link">
              Console
            </Link>
          </nav>

          <div className="action-area">
            <button
              className="post-job-btn"
              onClick={() => navigate("/jobs/post")}
            >
              <Briefcase size={16} />
              <span>Post Opening</span>
            </button>
            <div className="auth-group">
              <Link to="/login" className="auth-link">
                <Lock size={14} />
                <span>Login</span>
              </Link>
              <Link to="/signup" className="signup-btn">
                <span>Join Elite</span>
              </Link>
            </div>
          </div>

          <button
            className="mobile-menu-toggle"
            onClick={() => setSidebarOpen(true)}
            aria-label="Open menu"
          >
            <Menu size={24} />
          </button>
        </div>
      </header>

      {/* Sidebar / Drawer */}
      <div
        className={`mobile-sidebar-overlay ${sidebarOpen ? "active" : ""}`}
        onClick={() => setSidebarOpen(false)}
      />
      <aside className={`mobile-sidebar ${sidebarOpen ? "open" : ""}`}>
        <div className="sidebar-header">
          <div className="logo">
            <Sparkles size={24} />
            <span>EliteHome</span>
          </div>
          <button className="close-btn" onClick={() => setSidebarOpen(false)}>
            <X size={24} />
          </button>
        </div>

        <nav className="sidebar-nav">
          <Link to="/jobs" onClick={() => setSidebarOpen(false)}>
            Home
          </Link>
          <Link to="/jobs/apply" onClick={() => setSidebarOpen(false)}>
            Candidate Portfolio
          </Link>
          <Link to="/dashboard/employee" onClick={() => setSidebarOpen(false)}>
            Dashboard
          </Link>
        </nav>

        <div className="sidebar-actions">
          <button
            onClick={() => {
              navigate("/jobs/post");
              setSidebarOpen(false);
            }}
            className="sidebar-post-btn"
          >
            Post a Job
          </button>
          <Link
            to="/login"
            className="sidebar-auth-link"
            onClick={() => setSidebarOpen(false)}
          >
            <Lock size={16} /> Login
          </Link>
          <Link
            to="/signup"
            className="sidebar-signup-link"
            onClick={() => setSidebarOpen(false)}
          >
            <User size={16} /> Register
          </Link>
        </div>
      </aside>
    </>
  );
};

export { JobNavbar };
