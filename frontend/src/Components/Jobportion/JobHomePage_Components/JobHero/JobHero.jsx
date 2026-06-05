import React from "react";
import "./JobHero.css";
import { Link, useNavigate } from "react-router-dom";
import { Sparkles, ArrowRight, CheckCircle2 } from "lucide-react";

const JobHero = () => {
  const navigate = useNavigate();
  return (
    <section className="job-hero">
      <div className="hero-background">
        <div className="overlay-gradient" />
        <img
          src="/imges/jobbg.avif"
          alt="Professional Cleaning Services"
        />
      </div>

      <div className="hero-container">
        <div className="hero-content">
          <div className="badge animate-fade">
            <Sparkles size={14} />
            <span>Find Your Dream Job</span>
          </div>

          <h1 className="hero-title">
            Build Your Career with
            <span className="text-highlight">  EliteHome</span>
          </h1>

          <p className="hero-description">
            Find jobs with good families and companies. We connect skilled workers with 
            trusted employers who need your help.
          </p>

          <div className="hero-cta">
            <Link to="/jobs/jobcategories" className="primary-cta">
              Browse Jobs
              <ArrowRight size={20} />
            </Link>
            <button
              className="secondary-cta"
              onClick={() => navigate("/jobs/jobs/post")}
            >
              Post a Job
            </button>
          </div>

          <div className="hero-stats">
            <div className="stat-item">
              <CheckCircle2 size={16} />
              <span>Verified Employers</span>
            </div>
            <div className="stat-item">
              <CheckCircle2 size={16} />
              <span>Quick Hiring</span>
            </div>
            <div className="stat-item">
              <CheckCircle2 size={16} />
              <span>Good Salary</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export { JobHero };