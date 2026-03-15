import React from "react";
import "./AllJobsSection.css"
import { JobCard } from "./JobCard/JobCard";


const AllJobsSection = () => {
  const allJobs = [
    {
      id: 4,
      title: "Deep Cleaning Technician",
      company: "Pro Clean Faisalabad",
      location: "Faisalabad, Punjab",
      salary: "PKR 45,000 - 60,000 / month",
      type: "Full-time",
      posted: "2 days ago",
      applicants: 12,
      positions: 3,
    },
    {
      id: 5,
      title: "Office Cleaning Professional",
      company: "City Office Cleaners",
      location: "Lahore, Punjab",
      salary: "PKR 1,500 - 2,200 / day",
      type: "Part-time",
      posted: "3 days ago",
      applicants: 26,
      positions: 5,
    },
    {
      id: 6,
      title: "Hotel Housekeeping Staff",
      company: "Royal Hotels Pakistan",
      location: "Islamabad",
      salary: "PKR 40,000 - 55,000 / month",
      type: "Full-time",
      posted: "1 week ago",
      applicants: 31,
      positions: 6,
    },
    {
      id: 7,
      title: "Window Cleaning Specialist",
      company: "ClearView Services",
      location: "Faisalabad, Punjab",
      salary: "PKR 50,000 - 65,000 / month",
      type: "Full-time",
      posted: "4 days ago",
      applicants: 9,
      positions: 2,
    },
    {
      id: 8,
      title: "Carpet & Upholstery Cleaner",
      company: "Refresh Home Cleaning",
      location: "Multan, Punjab",
      salary: "PKR 1,800 - 2,500 / day",
      type: "Contract",
      posted: "5 days ago",
      applicants: 18,
      positions: 4,
    },
  ];
  return (
    <>
      <section className="alljobs-section">
        <div className="alljobs-container">
          <div className="alljobs-header">
            <h2>All Jobs ({allJobs.length})</h2>

            <select className="job-sort">
              <option>Most Recent</option>
              <option>Highest Salary</option>
              <option>Most Relevant</option>
              <option>Closest Location</option>
            </select>
          </div>

          <div className="alljobs-grid">
            {allJobs.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export { AllJobsSection };
