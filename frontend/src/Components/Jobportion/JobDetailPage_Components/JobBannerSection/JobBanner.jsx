import React from "react";
import {
  CheckCircle,
  MapPin,
  DollarSign,
  Briefcase,
  Clock,
  Star,
  Users,
  TrendingUp,
} from "lucide-react";
import "./JobBanner.css";

const JobBanner = ({ job }) => {
  if (!job) return null;

  return (
    <section className="job-banner">
      <div className="banner-image-wrapper">
        <img src={job.banner} alt="Company Banner" className="banner-image" />
        <div className="banner-overlay" />
      </div>

      <div className="banner-content">
        <div className="container">
          <div className="banner-card">
            <div className="banner-left">
              <div className="company-logo">
                <img src={job.logo} alt={job.company} />
              </div>

              <div className="banner-details">
                <div className="badge-row">
                  <span className="badge-type">{job.type}</span>
                  {job.verified && (
                    <span className="badge-verified">
                      <CheckCircle size={14} />
                      Verified
                    </span>
                  )}
                  {job.urgent && <span className="badge-urgent">Urgent</span>}
                </div>

                <h1 className="banner-title">{job.title}</h1>
                <p className="banner-company">{job.company}</p>

                <div className="banner-meta">
                  <div className="meta-item">
                    <MapPin size={16} />
                    <span>{job.location}</span>
                  </div>
                  <div className="meta-item">
                    <DollarSign size={16} />
                    <span>{job.salary}</span>
                  </div>
                  <div className="meta-item">
                    <Briefcase size={16} />
                    <span>{job.experience}</span>
                  </div>
                  <div className="meta-item">
                    <Clock size={16} />
                    <span>{job.posted}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="banner-stats">
              <div className="stat-box">
                <span className="stat-value">
                  <Star size={16} className="star-icon" /> {job.rating}
                </span>
                <span className="stat-label">{job.reviews} Reviews</span>
              </div>
              <div className="stat-box">
                <span className="stat-value">{job.applicants}</span>
                <span className="stat-label">Applicants</span>
              </div>
              <div className="stat-box highlight">
                <span className="stat-value">{job.positions}</span>
                <span className="stat-label">Open Spots</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export { JobBanner };
