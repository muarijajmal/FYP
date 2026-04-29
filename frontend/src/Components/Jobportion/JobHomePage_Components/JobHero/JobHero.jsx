import React from "react";
import "./JobHero.css";

import { Link, useNavigate } from "react-router-dom";
import { JobStates } from "./JobState/JobStates";

const JobHero = () => {
  const navigate = useNavigate();
  return (
    <>
      <header className="job-hero">
        {/* Background Image */}
        <div className="hero-image-wrapper">
          <img
            src="https://images.unsplash.com/photo-1627669915725-d0c8a0002fce?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920"
            alt="Professional cleaning team"
          />
        </div>

        {/* Gradient Overlay */}
        <div className="hero-overlay"></div>

        {/* Content */}
        <div className="hero-content">
          <h1>
            Build Your Career in <span>Professional Cleaning</span>
          </h1>

          <p>
            Join thousands of cleaning professionals finding meaningful work
            with verified employers. Flexible schedules, competitive pay, and
            growth opportunities.
          </p>

          <div className="hero-buttons">
            <Link to="/jobcategories" className="btn-primary">
              Find Work
            </Link>

            <button
              className="btn-secondary"
              onClick={() => navigate("/jobposting")}
            >
              Post a Job
            </button>
          </div>
          <div className="jobstate">
            <JobStates />
          </div>
        </div>
      </header>
    </>
  );
};

export { JobHero };
