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
} from "lucide-react";
import "./FeaturedJobCard.css";

const FeaturedJobCard = ({ job }) => {
  const [isSaved, setIsSaved] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    setIsSaved(!isSaved);
  };

  const handleShare = (e) => {
    e.preventDefault();

    if (navigator.share) {
      navigator.share({
        title: job.title,
        text: `Check out this job at ${job.company}`,
        url: window.location.origin + `/jobs/${job.id}`,
      });
    }
  };

  return (
    <>
      <Link to={`/jobs/${job.id}`} className="job-card">
        <div className="job-card-body">
          <div className="job-header">
            <img src={job.logo} alt={job.company} className="company-logo" />

            <div className="job-company">
              <div className="job-tags">
                {job.verified && (
                  <span className="tag verified">
                    <CheckCircle size={12} /> Verified
                  </span>
                )}

                {job.urgent && (
                  <span className="tag urgent">
                    <AlertCircle size={12} /> Urgent
                  </span>
                )}
              </div>

              <p className="company-name">{job.company}</p>
            </div>

            <div className="job-actions">
              <button onClick={handleSave} className="icon-btn">
                <Bookmark size={16} />
              </button>

              <button onClick={handleShare} className="icon-btn">
                <Share2 size={16} />
              </button>
            </div>
          </div>

          <h3 className="job-title">{job.title}</h3>

          {/* rating */}

          <div className="job-rating">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={16}
                className={i < Math.floor(job.rating) ? "star filled" : "star"}
              />
            ))}

            <span>{job.rating}</span>
            <span className="reviews">({job.reviews} reviews)</span>
          </div>

          {/* details */}

          <div className="job-details">
            <p>
              <MapPin size={14} /> {job.location}
            </p>

            <p>
              <DollarSign size={14} /> {job.salary}
            </p>

            <p>
              <Briefcase size={14} /> {job.type} • {job.experience}
            </p>

            <p>
              <Clock size={14} /> Posted {job.posted}
            </p>
          </div>

          {/* skills */}

          <div className="job-skills">
            {job.skills.slice(0, 3).map((skill, index) => (
              <span key={index}>{skill}</span>
            ))}
          </div>
        </div>

        {/* footer */}

        <div className="job-footer">
          <button
            className="apply-btn"
            onClick={(e) => {
              e.preventDefault();
              window.location.href = `/jobs/apply/${job.id}`;
            }}
          >
            Quick Apply
          </button>

          <button className="details-btn">View Details</button>
        </div>
      </Link>
    </>
  );
};

export { FeaturedJobCard };
