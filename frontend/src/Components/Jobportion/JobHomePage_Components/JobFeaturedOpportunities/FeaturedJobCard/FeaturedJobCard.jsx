import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  MapPin,
  DollarSign,
  Briefcase,
  Star,
  CheckCircle,
  Bookmark,
  Share2,
  AlertCircle,
  Clock,
  ArrowUpRight,
} from "lucide-react";
import "../FeaturedJobCard/FeaturedJobCard.css";

const FeaturedJobCard = ({ job }) => {
  const [isSaved, setIsSaved] = useState(false);

  return (
    <div className="featured-job-card">
      <div className="card-top">
        <div className="company-info">
          <div className="logo-box">
            <img src={job.logo} alt={job.company} />
          </div>
          <div className="name-box">
            <h3>{job.company}</h3>
            <div className="rating">
              <Star size={12} className="star-filled" />
              <span>{job.rating}</span>
              <span className="count">({job.reviews})</span>
            </div>
          </div>
        </div>

        <div className="card-actions">
          <button
            className={`icon-btn ${isSaved ? "active" : ""}`}
            onClick={() => setIsSaved(!isSaved)}
          >
            <Bookmark size={16} fill={isSaved ? "currentColor" : "none"} />
          </button>
          <button className="icon-btn">
            <Share2 size={16} />
          </button>
        </div>
      </div>

      <div className="card-main">
        <div className="job-tags">
          {job.verified && (
            <span className="tag verified">
              <CheckCircle size={10} /> Certified
            </span>
          )}
          {job.urgent && (
            <span className="tag urgent">
              <AlertCircle size={10} /> Priority
            </span>
          )}
        </div>

        <h2 className="job-title">{job.title}</h2>

        <div className="meta-info">
          <span className="meta-item">
            <MapPin size={14} /> {job.location}
          </span>
          <span className="meta-item">
            <DollarSign size={14} /> {job.salary}
          </span>
          <span className="meta-item">
            <Briefcase size={14} /> {job.type} • {job.experience}
          </span>
        </div>

        <div className="skill-tags">
          {job.skills.map((skill) => (
            <span key={skill} className="skill">
              {skill}
            </span>
          ))}
        </div>
      </div>

      <div className="card-footer">
        <div className="post-time">
          <Clock size={12} />
          <span>Active {job.posted}</span>
        </div>
        <div className="links">
          <Link to={`/jobs/jobs/${job.id}`} className="details-link">
            View Details
          </Link>
          <Link to={`/jobs/jobs/apply/${job.id}`} className="apply-btn">
            Apply Now <ArrowUpRight size={14} />
          </Link>
        </div>
      </div>
    </div>
  );
};

export { FeaturedJobCard };
