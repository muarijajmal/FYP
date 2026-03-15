import React, { useState } from "react";
import "./JobNavbar.css";
import { Link, useNavigate } from "react-router-dom";
import { Sparkles } from "lucide-react";
const JobNavbar = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();
  return (
    <>
      <div className="job-navbar-container" id="jobtop">
        <div className="logo">
          <h1>
            <Link to="/">
              <Sparkles size={32} />
              CleanHub
            </Link>
          </h1>
        </div>
        <div className="pages">
          <Link to="/Jobhome">Home</Link>
          <Link to="/candidateform">Candidate</Link>
          <Link to="/emplayout">Dashboard</Link>
        </div>
        <div className="signup-section">
          <div className="btn">
            <button onClick={() => navigate("/jobposting")}>post a job</button>
          </div>
          <div className="signup">
            <i className="fa-regular fa-user"></i>
            <Link to="/signup">signup</Link>
          </div>
          <div className="login">
            <i className="fa-solid fa-lock"></i>
            <Link to="/login">login</Link>
          </div>
        </div>
        <div className="menu" onClick={() => setSidebarOpen(true)}>
          <i className="fa-solid fa-list"></i>
        </div>
      </div>
      <div className={`sidebar ${sidebarOpen ? "sidebar-open" : ""} `}>
        <div className="close-btn" onClick={() => setSidebarOpen(false)}>
          <i className="fa-solid fa-x"></i>
        </div>

        <div className="sidebar-pages">
          <Link to="/">Home</Link>
          <Link to="/candidateform">Candidate</Link>
          <Link to="emplayout">Employee</Link>
        </div>
        <div className="sidebar-signup-section">
          <div className="btn">
            <button onClick={() => navigate("/jobposting")}>post a job</button>
          </div>
          <div className="signup">
            <i className="fa-regular fa-user"></i>
            <Link to="">signup</Link>
          </div>
          <div className="login">
            <i className="fa-solid fa-lock"></i>
            <Link to="">login</Link>
          </div>
        </div>
      </div>
    </>
  );
};

export { JobNavbar };
