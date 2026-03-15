import React from "react";
import { Link } from "react-router-dom";
import {
  MapPin,
  DollarSign,
  Briefcase,
  Clock,
  TrendingUp,
  Users,
} from "lucide-react";
import "./JobCard.css"

const JobCard = ({ job }) => {
  return (
    <>
      <Link to={`/jobs/${job.id}`} className="jobcard">
        <div className="jobcard-header">
          <div className="job-info">
            <h3>{job.title}</h3>
            <p>{job.company}</p>
          </div>

          <span className="job-type">{job.type}</span>
        </div>

        <div className="jobcard-details">
          <p>
            <MapPin size={16} /> {job.location}
          </p>

          <p>
            <DollarSign size={16} /> {job.salary}
          </p>

          <p>
            <Clock size={16} /> {job.posted}
          </p>
          <p>
            <Briefcase size={16} /> {job.type}
          </p>

          <p>
            <Users size={16} /> {job.applicants} applicants
          </p>
        </div>

        {job.positions > 1 && (
          <div className="job-positions">
            <TrendingUp size={16} />
            <span>{job.positions} positions available</span>
          </div>
        )}

        <button
          className="apply-btn"
          onClick={(e) => {
            e.preventDefault();
            window.location.href = `/jobs/apply/${job.id}`;
          }}
        >
          Apply Now
        </button>
      </Link>
    </>
  );
};

export { JobCard };
