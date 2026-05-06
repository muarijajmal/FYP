import React, { useState } from "react";
import { Bookmark, Share2, Award, Mail, MessageSquare } from "lucide-react";
import { Link } from "react-router-dom";
import "./JobSidebar.css";

const JobSidebar = ({ job, onApplyClick }) => {
  const [isSaved, setIsSaved] = useState(false);
  if (!job) return null;

  return (
    <aside className="job-sidebar-area">
      {/* Main Action Card */}
      <section className="sidebar-card action-card">
        <div className="salary-display">
          <p className="label">Yearly Salary</p>
          <h2 className="amount">{job.salary}</h2>
        </div>

        <button className="main-apply-btn" onClick={onApplyClick}>
          Apply Now
        </button>

        <div className="aux-actions">
          <button
            className={`action-btn ${isSaved ? "active" : ""}`}
            onClick={() => setIsSaved(!isSaved)}
          >
            <Bookmark size={18} fill={isSaved ? "#10b981" : "none"} />
            {isSaved ? "Saved" : "Save Job"}
          </button>

          <button className="action-btn">
            <Share2 size={18} />
            Share
          </button>
        </div>

        <div className="quick-info">
          <div className="info-row">
            <span>Employment</span>
            <strong>{job.type}</strong>
          </div>
          <div className="info-row">
            <span>Experience</span>
            <strong>{job.experience}</strong>
          </div>
          <div className="info-row">
            <span>Openings</span>
            <strong className="green">{job.positions} Positions</strong>
          </div>
          <div className="info-row">
            <span>Interest</span>
            <strong>{job.applicants} Applicants</strong>
          </div>
        </div>
      </section>

      {/* Safety/Tips Card */}
      <section className="sidebar-card tips-card">
        <div className="card-header">
          <Award size={20} className="icon-green" />
          <h3>Smart Tips</h3>
        </div>
        <ul className="tip-list">
          <li>Keep your cleaning certificates ready.</li>
          <li>Mention your best skills in your intro.</li>
          <li>Check your contact info is correct.</li>
          <li>Be honest about your experience level.</li>
        </ul>
      </section>

      {/* Support Card */}
      <section className="sidebar-card support-card">
        <h3>Need Help?</h3>
        <p>Our support team is here to help you with your application steps.</p>
        <div className="support-buttons">
          <button className="sup-btn">
            <Mail size={16} /> Email Support
          </button>
          <button className="sup-btn">
            <MessageSquare size={16} /> Live Chat
          </button>
        </div>
      </section>
    </aside>
  );
};

export { JobSidebar };
