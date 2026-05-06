import React from "react";
import {
  CheckCircle,
  Calendar,
  Clock,
  TrendingUp,
  Users,
  Building2,
  Award,
  Star,
  Globe,
  Phone,
  Mail,
  MapPin,
  DollarSign,
} from "lucide-react";
import { Link } from "react-router-dom";
import "./JobContent.css";

const JobContent = ({ job }) => {
  if (!job) return null;

  const reviews = [
    {
      author: "Sara Khan",
      role: "Cleaner",
      rating: 5,
      date: "2 weeks ago",
      text: "Love working here! The team is very supportive and I get paid well.",
    },
    {
      author: "John Doe",
      role: "Team Lead",
      rating: 4,
      date: "1 month ago",
      text: "Good benefits and fair hours. Management actually listens to us.",
    },
  ];

  return (
    <div className="job-content-area">
      {/* Description */}
      <section className="content-card">
        <h3 className="section-title">Job Description</h3>
        <p className="description-text">{job.description}</p>
      </section>

      {/* Lists Section */}
      <div className="details-grid">
        <section className="content-card">
          <h3 className="section-title">Main Tasks</h3>
          <ul className="check-list">
            {job.responsibilities.map((item, idx) => (
              <li key={idx}>
                <CheckCircle size={18} className="icon-green" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="content-card">
          <h3 className="section-title">What You Need</h3>
          <ul className="dot-list">
            {job.requirements.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </section>
      </div>

      {/* Benefits */}
      <section className="content-card">
        <h3 className="section-title">Benefits & Perks</h3>
        <div className="benefits-list">
          {job.benefits.map((item, idx) => (
            <div key={idx} className="benefit-pill">
              <CheckCircle size={16} />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Company Info */}
      <section className="content-card company-card">
        <h3 className="section-title">About the Company</h3>
        <p className="description-text">{job.companyInfo.about}</p>

        <div className="company-stats-grid">
          <div className="comp-stat">
            <Calendar size={20} />
            <div>
              <p className="val">{job.companyInfo.founded}</p>
              <p className="lab">Founded</p>
            </div>
          </div>
          <div className="comp-stat">
            <Users size={20} />
            <div>
              <p className="val">{job.companyInfo.employees}</p>
              <p className="lab">Employees</p>
            </div>
          </div>
          <div className="comp-stat">
            <Building2 size={20} />
            <div>
              <p className="val">{job.companyInfo.locations}</p>
              <p className="lab">Locations</p>
            </div>
          </div>
        </div>

        <div className="company-footer">
          <a href={`https://${job.companyInfo.website}`} className="comp-link">
            <Globe size={16} /> {job.companyInfo.website}
          </a>
          <a href={`tel:${job.companyInfo.phone}`} className="comp-link">
            <Phone size={16} /> {job.companyInfo.phone}
          </a>
        </div>
      </section>

      {/* Reviews */}
      <section className="content-card">
        <h3 className="section-title">Worker Reviews</h3>
        <div className="reviews-stack">
          {reviews.map((rev, idx) => (
            <div key={idx} className="review-item">
              <div className="rev-head">
                <div>
                  <strong>{rev.author}</strong>
                  <span>{rev.role}</span>
                </div>
                <div className="rev-rating">
                  <Star size={14} fill="#f59e0b" color="#f59e0b" />
                  <strong>{rev.rating}.0</strong>
                </div>
              </div>
              <p className="rev-text">{rev.text}</p>
              <span className="rev-date">{rev.date}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export { JobContent };
