import React from "react";
import "./AllJobsSection.css";
import { JobCard } from "../AllJobsSection/JobCard/JobCard";
import { Grid, List, SlidersHorizontal } from "lucide-react";

const AllJobsSection = () => {
  const allJobs = [
    {
      id: 4,
      title: "Deep Cleaning Protocols Technician",
      company: "Pro Clean Faisalabad",
      location: "Faisalabad, Punjab",
      salary: "PKR 45k - 60k",
      type: "Full-time",
      posted: "2d ago",
      applicants: 12,
      positions: 3,
    },
    {
      id: 5,
      title: "Executive Office Sanitarian",
      company: "City Office Cleaners",
      location: "Lahore, Punjab",
      salary: "PKR 2,200 / day",
      type: "Shift",
      posted: "3d ago",
      applicants: 26,
      positions: 5,
    },
    {
      id: 6,
      title: "Hospitality Housekeeping Lead",
      company: "Royal Hotels Pakistan",
      location: "Islamabad, Capital",
      salary: "PKR 40k - 55k",
      type: "Full-time",
      posted: "1w ago",
      applicants: 31,
      positions: 6,
    },
    {
      id: 7,
      title: "High-Altitude Glazing Specialist",
      company: "ClearView Services",
      location: "Karachi, Sindh",
      salary: "PKR 50k - 65k",
      type: "Full-time",
      posted: "4d ago",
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
                <option>Chronological</option>
                <option>Premium Yield</option>
                <option>Matching Logic</option>
              </select>
            </div>
          </div>
        </header>

        <div className="jobs-list">
          {allJobs.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>

        <div className="pagination">
          <button className="prev" disabled>
            Previous
          </button>
          <div className="pages">
            <button className="active">1</button>
            <button>2</button>
            <button>3</button>
            <span>...</span>
            <button>12</button>
          </div>
          <button className="next">Next Phase</button>
        </div>
      </div>
    </section>
  );
};

export { AllJobsSection };
