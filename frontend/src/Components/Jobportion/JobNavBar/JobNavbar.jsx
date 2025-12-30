import React, { useState } from "react";
import "./JobNavbar.css";
import { Link } from "react-router-dom";

const JobNavbar = () => {
    const [sidebarOpen , setSidebarOpen] = useState(false)
  return (
    <>
      <div className="job-navbar-container">
        <div className="logo">
          <h1>helping devs</h1>
        </div>
        <div className="pages">
          <Link href="">Home</Link>
          <Link href="">Candidate</Link>
          <Link href="">Employee</Link>
        </div>
        <div className="signup-section">
          <div className="btn">
            <button>post a job</button>
          </div>
          <div className="signup">
            <i className="fa-regular fa-user"></i>
            <Link href="">signup</Link>
          </div>
          <div className="login">
            <i className="fa-solid fa-lock"></i>
            <a href="">login</a>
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
          <Link href="">Home</Link>
          <Link href="">Candidate</Link>
          <Link href="">Employee</Link>
        </div>
        <div className="sidebar-signup-section">
          <div className="btn">
            <button>post a job</button>
          </div>
          <div className="signup">
            <i className="fa-regular fa-user"></i>
            <Link href="">signup</Link>
          </div>
          <div className="login">
            <i className="fa-solid fa-lock"></i>
            <a href="">login</a>
          </div>
        </div>
      </div>
    </>
  );
};

export { JobNavbar };
