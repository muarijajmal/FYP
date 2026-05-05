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
          src="https://images.unsplash.com/photo-1627669915725-d0c8a0002fce?auto=format&fit=crop&q=80&w=1920"
          alt="Elite Cleaning Professional"
        />
      </div>

      <div className="hero-container">
        <div className="hero-content">
          <div className="badge animate-fade">
            <Sparkles size={14} />
            <span>Premier Cleaning Network</span>
          </div>

          <h1 className="hero-title">
            Architect Your Career in
            <span className="text-highlight">  Molecular Excellence.</span>
          </h1>

          <p className="hero-description">
            Connect with distinguished households and commercial entities
            seeking the gold standard in professional sanitation and management.
          </p>

          <div className="hero-cta">
            <Link to="/jobcategories" className="primary-cta">
              Discover Openings
              <ArrowRight size={20} />
            </Link>
            <button
              className="secondary-cta"
              onClick={() => navigate("/jobs/post")}
            >
              Talent Acquisition
            </button>
          </div>

          <div className="hero-stats">
            <div className="stat-item">
              <CheckCircle2 size={16} />
              <span>Verified Employers</span>
            </div>
            <div className="stat-item">
              <CheckCircle2 size={16} />
              <span>72h Selection Cycle</span>
            </div>
            <div className="stat-item">
              <CheckCircle2 size={16} />
              <span>Premium Compensation</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export { JobHero };
