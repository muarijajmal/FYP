import React from "react";
import "./AllJobsSection.css";
import { JobCard } from "../AllJobsSection/JobCard/JobCard";
import { Grid, List, SlidersHorizontal } from "lucide-react";
import { useNavigate } from "react-router-dom";

const AllJobsSection = () => {
  const navigate = useNavigate();
  const allJobs = [
    {
      id: 4,
      title: "Deep Cleaning Technician",
      company: "Pro Clean Faisalabad",
      location: "Samamdari Road, Four Season",
      salary: "PKR 45,000 - 60,000",
      type: "Full-time",
      posted: "2 days ago",
      applicants: 12,
      positions: 3,
    },
    {
      id: 5,
      title: "Office Cleaner",
      company: "City Office Cleaners",
      location: "Samamdari Road, Allied Housing",
      salary: "PKR 2,200 per day",
      type: "Shift",
      posted: "3 days ago",
      applicants: 26,
      positions: 5,
    },
    {
      id: 6,
      title: "Hotel Housekeeping Supervisor",
      company: "Royal Hotels Pakistan",
      location: "Samamdari Road, Sehgal City",
      salary: "PKR 40,000 - 55,000",
      type: "Full-time",
      posted: "1 week ago",
      applicants: 31,
      positions: 6,
    },
    {
      id: 7,
      title: "Window Cleaning Specialist",
      company: "ClearView Services",
      location: "Samamdari Road, Canal View",
      salary: "PKR 50,000 - 65,000",
      type: "Full-time",
      posted: "4 days ago",
      applicants: 9,
      positions: 2,
    },
  ];

  return (
    <section className="all-jobs-section">
      <div className="section-container">
        <header className="section-head">
          <div className="title-area">
            <h2>
              General Openings <span>({allJobs.length})</span>
            </h2>
            <p>Access the broader ecosystem of professional cleaning roles.</p>
          </div>

          <div className="controls">
            <div className="view-toggle">
              <button className="active">
                <Grid size={16} />
              </button>
              <button>
                <List size={16} />
              </button>
            </div>
            <div className="sort-box">
              <SlidersHorizontal size={14} />
              <select>
                <option>Newest First</option>
                <option>Highest Salary</option>
                <option>Best Match</option>
              </select>
            </div>
          </div>
        </header>

        <div className="jobs-list">
          {allJobs.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>

        <div
          className="alljob-btn"
          onClick={() => navigate("/jobs/jobcategories")}
        >
          <button>Checkout all jobs</button>
        </div>
      </div>
    </section>
  );
};

export { AllJobsSection };
