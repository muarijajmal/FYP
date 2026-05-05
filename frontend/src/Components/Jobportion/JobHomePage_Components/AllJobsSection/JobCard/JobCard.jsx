import React from "react";
import { Link } from "react-router-dom";
import { MapPin, DollarSign, Briefcase, Users, ArrowRight } from "lucide-react";
import "./JobCard.css";

const JobCard = ({ job }) => {
  return (
    <div className="job-row-card">
      <div className="job-basic-info">
        <h3>{job.title}</h3>
        <p>{job.company}</p>
      </div>

      <div className="job-tags-info">
        <span className="info-tag">
          <MapPin size={12} /> {job.location}
        </span>
        <span className="info-tag">
          <Briefcase size={12} /> {job.type}
        </span>
        <span className="info-tag">
          <DollarSign size={12} /> {job.salary}
        </span>
      </div>

      <div className="job-activity">
        <div className="applicant-stat">
          <Users size={14} />
          <span>{job.applicants} Applied</span>
        </div>
        <span className="posted-time">{job.posted}</span>
      </div>

      <div className="job-action">
        <Link to={`/jobs/${job.id}`} className="view-link">
          Protocol Details
          <ArrowRight size={16} />
        </Link>
      </div>
    </div>
  );
};

export { JobCard };
