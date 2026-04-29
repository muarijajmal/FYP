import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Sparkles, Menu, X, User, Lock } from "lucide-react";
import "./JobNavbar.css";

const JobNavbar = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <>
      <header className="job-navbar-container" id="jobtop">
        <div className="logo">
          <h1>
            <Link to="/">
              <Sparkles size={32} />
              CleanHub
            </Link>
          </h1>
        </div>

        <nav className="pages">
          <Link to="/jobs">Home</Link>
          <Link to="/jobs/apply/:id">Candidate</Link>
          <Link to="/dashboard/employee">Dashboard</Link>
        </nav>

        <div className="signup-section">
          <div className="btn">
            <button onClick={() => navigate("/jobs/post")}>post a job</button>
          </div>
          <div className="signup">
            <User size={16} />
            <Link to="/signup">signup</Link>
          </div>
          <div className="login">
            <Lock size={16} />
            <Link to="/login">login</Link>
          </div>
        </div>

        <button
          className="menu"
          onClick={() => setSidebarOpen(true)}
          aria-label="Open menu"
        >
          <Menu size={24} />
        </button>
      </header>

      <aside className={`sidebar ${sidebarOpen ? "sidebar-open" : ""}`}>
        <button
          className="close-btn"
          onClick={() => setSidebarOpen(false)}
          aria-label="Close menu"
        >
          <X size={24} />
        </button>

        <nav className="sidebar-pages">
          <Link to="/jobs" onClick={() => setSidebarOpen(false)}>
            Home
          </Link>
          <Link to="/jobs/apply/:id" onClick={() => setSidebarOpen(false)}>
            Candidate
          </Link>
          <Link to="/dashboard/employee" onClick={() => setSidebarOpen(false)}>
            Dashboard
          </Link>
        </nav>

        <div className="sidebar-signup-section">
          <div className="btn">
            <button
              onClick={() => {
                navigate("/jobs/post");
                setSidebarOpen(false);
              }}
            >
              post a job
            </button>
          </div>
          <div className="signup">
            <User size={16} />
            <Link to="/signup" onClick={() => setSidebarOpen(false)}>
              signup
            </Link>
          </div>
          <div className="login">
            <Lock size={16} />
            <Link to="/login" onClick={() => setSidebarOpen(false)}>
              login
            </Link>
          </div>
        </div>
      </aside>
    </>
  );
};

export { JobNavbar };
