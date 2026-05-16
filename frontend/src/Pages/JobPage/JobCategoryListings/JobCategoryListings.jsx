import React from "react";
import { useState, useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import {
  Search,
  MapPin,
  DollarSign,
  Clock,
  Briefcase,
  Filter,
  ChevronLeft,
  CheckCircle,
} from "lucide-react";
import "./JobCategoryListings.css";
import { jobs } from "../Job";
import { ApplyModal } from "../../../Components/Jobportion/JobHomePage_Components/ApplyModel";

const JobCategoryListings = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const categoryId = searchParams.get("category") || "all";

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedJob, setSelectedJob] = useState(null);
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [jobToApply, setJobToApply] = useState(null);
  const [sortBy, setSortBy] = useState("Most Recent");

  const categoryNames = {
    cleaning: "Cleaning Jobs",
    fumigation: "Fumigation Jobs",
    cooking: "Cooking Jobs",
    laundry: "Laundry Jobs",
    babysitting: "Babysitting Jobs",
    "elderly-care": "Elderly Care Jobs",
    "other-services": "Other Services",
  };

  const currentCategoryName = categoryNames[categoryId] || "Job Opportunities";

  // Sorting and filtering logic
  const filteredJobs = jobs.filter((job) => {
    const matchesCategory = categoryId === "all" || job.category === categoryId;
    const matchesSearch =
      job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.company.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const selectedJobData = jobs.find((j) => j.id === selectedJob) || filteredJobs[0];

  useEffect(() => {
    if (!selectedJob && filteredJobs.length > 0) {
      setSelectedJob(filteredJobs[0].id);
    }
  }, [filteredJobs, selectedJob]);

  const handleApplyClick = (job) => {
    setJobToApply(job);
    setIsApplyModalOpen(true);
  };

  return (
    <div className="job_listings">
      {/* Dynamic Header */}
      <section className="job_listings_header">
        <div className="job_listings_header_container">
          <button
            onClick={() => navigate("/jobs/jobcategories")}
            className="job_listings_back_btn"
          >
            <ChevronLeft size={16} />
            Back to Categories
          </button>
          <h1 className="job_listings_title">{currentCategoryName}</h1>
          <p className="job_listings_subtitle">
            Find the perfect career move matching your expertise
          </p>
        </div>
      </section>

      {/* Modern Search */}
      <section className="job_listings_search">
        <div className="job_listings_search_container">
          <div className="job_listings_search_wrapper">
            <div className="job_listings_search_input_wrapper">
              <Search className="job_listings_search_icon" size={18} />
              <input
                type="text"
                placeholder="Search jobs by title or company..."
                className="job_listings_search_input"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <button className="job_listings_filter_btn">
              <Filter size={16} />
              Filter
            </button>
          </div>
        </div>
      </section>

      {/* Main Jobs View */}
      <section className="job_listings_jobs">
        <div className="job_listings_jobs_container">
          <div className="job_listings_jobs_header">
            <h2 className="job_listings_jobs_count">
              {filteredJobs.length} Results Found
            </h2>
            <select
              className="job_listings_sort_select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option>Most Recent</option>
              <option>Highest Salary</option>
            </select>
          </div>

          {filteredJobs.length > 0 ? (
            <div className="job_listings_content">
              {/* Job Card List */}
              <div className="job_listings_cards">
                {filteredJobs.map((job) => (
                  <div
                    key={job.id}
                    onClick={() => navigate(`/jobs/job-detail/${job.id}`)}
                    className={`job_listings_card ${selectedJob === job.id ? "active" : ""}`}
                  >
                    <div className="job_listings_card_header">
                      <div className="job_listings_card_info">
                        <h3 className="job_listings_card_title">{job.title}</h3>
                        <p className="job_listings_card_company">{job.company}</p>
                      </div>
                      <span className="job_listings_card_type">{job.type}</span>
                    </div>

                    <div className="job_listings_card_details">
                      <div className="job_listings_card_detail">
                        <MapPin size={14} />
                        <span>{job.location}</span>
                      </div>
                      <div className="job_listings_card_detail">
                        <DollarSign size={14} />
                        <span>{job.salary}</span>
                      </div>
                      <div className="job_listings_card_detail">
                        <Clock size={14} />
                        <span>{job.posted}</span>
                      </div>
                    </div>

                    <p className="job_listings_card_desc">
                      {job.description.substring(0, 100)}...
                    </p>

                    <div className="job_listings_card_footer">
                      <span className="job_listings_card_applicants">
                        {job.applicants} Applied
                      </span>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleApplyClick(job);
                        }}
                        className="job_listings_apply_btn"
                      >
                        Apply Profile
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Detail Preview Sidebar */}
              {selectedJobData && (
                <div className="job_listings_sidebar">
                  <div className="job_listings_sidebar_card">
                    <h3 className="job_listings_sidebar_title">
                      {selectedJobData.title}
                    </h3>
                    <p className="job_listings_sidebar_company">
                      {selectedJobData.company}
                    </p>

                    <div className="job_listings_sidebar_details">
                      <div className="job_listings_sidebar_detail">
                        <MapPin size={18} />
                        <span>{selectedJobData.location}</span>
                      </div>
                      <div className="job_listings_sidebar_detail">
                        <DollarSign size={18} />
                        <span>{selectedJobData.salary}</span>
                      </div>
                      <div className="job_listings_sidebar_detail">
                        <Briefcase size={18} />
                        <span>{selectedJobData.type}</span>
                      </div>
                      <div className="job_listings_sidebar_detail">
                        <Clock size={18} />
                        <span>Added {selectedJobData.posted}</span>
                      </div>
                    </div>

                    <div className="job_listings_sidebar_section">
                      <h4>Job Info</h4>
                      <p>{selectedJobData.description}</p>
                    </div>

                    <div className="job_listings_sidebar_section">
                      <h4>Requirements</h4>
                      <ul className="job_listings_requirements">
                        {selectedJobData.requirements.map((req, idx) => (
                          <li key={idx}>
                            <CheckCircle size={14} />
                            {req}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <button
                      onClick={() => navigate(`/jobs/jobs/${selectedJobData.id}`)}
                      className="job_listings_apply_now_btn"
                    >
                      View Full Details
                    </button>
                    <button
                      onClick={() => handleApplyClick(selectedJobData)}
                      className="job_listings_save_btn"
                      style={{ background: "#0f172a", color: "white", borderColor: "#0f172a" }}
                    >
                      Process Application
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="job_listings_empty">
              <Briefcase className="job_listings_empty_icon" />
              <h3>No match found</h3>
              <p>We couldn't find any jobs matching your criteria.</p>
              <button
                onClick={() => navigate("/jobs/jobcategories")}
                className="job_listings_empty_btn"
              >
                Go Back
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Reusable Apply Modal */}
      <ApplyModal 
        isOpen={isApplyModalOpen} 
        onClose={() => setIsApplyModalOpen(false)} 
        jobData={jobToApply} 
      />
    </div>
  );
};

export { JobCategoryListings };
