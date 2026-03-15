import React from "react";
import "./JobWorking.css";
import { User, Briefcase, CheckCircle } from "lucide-react";

const JobWorking = () => {
  return (
    <>
      <section className="working-section">
        <div className="working-content">
          <h1>How JobHome Works</h1>
          <p>
            Finding cleaning or handyman jobs is easy. Follow these simple steps
            to start your career or hire professionals.
          </p>

          <div className="guide">
            <div className="guide-step">
              <User className="guide-icon" />
              <p>Create Account</p>
            </div>
            <div className="guide-step">
              <Briefcase className="guide-icon" />
              <p>Browse Jobs</p>
            </div>
            <div className="guide-step">
              <CheckCircle className="guide-icon" />
              <p>Apply / Hire</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export { JobWorking };
