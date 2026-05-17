import React, { useState, useEffect } from "react";
import {
  Calendar,
  MapPin,
  Clock,
  DollarSign,
  X,
  Phone,
  CheckCircle,
  AlertCircle,
  Star,
} from "lucide-react";
import axios from "axios";
import { backend_Url } from "../../../../../Config";
import { toast } from "react-toastify";
import "./JobList.css";

const JobList = () => {
  // ✅ STEP 1: Real data states
  const [activeTab, setActiveTab] = useState("active");
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedJob, setSelectedJob] = useState(null);
  const [updating, setUpdating] = useState(false);

  const getToken = () => localStorage.getItem("token");

  // ✅ STEP 2: Fetch jobs when tab changes
  useEffect(() => {
    fetchJobs();
  }, [activeTab]); // ← Tab change par refetch

  const fetchJobs = async () => {
    setLoading(true);
    try {
      const token = getToken();
      if (!token) {
        setError("Please login first");
        setLoading(false);
        return;
      }

      // ✅ STEP 3: API call with status filter
      const res = await axios.get(`${backend_Url}/api/employee/jobs`, {
        params: { status: activeTab }, // ?status=active or ?status=completed
        headers: { "x-auth-token": token },
      });

      if (res.data.success) {
        setJobs(res.data.data);
      }
    } catch (error) {
      console.error("Jobs fetch error:", error);
      setError("Failed to load jobs");
    } finally {
      setLoading(false);
    }
  };

  // ✅ STEP 4: Mark job as complete (REAL backend call)
  const handleMarkComplete = async (job) => {
    if (!window.confirm(`Mark "${job.title}" as completed?`)) return;

    setUpdating(true);
    try {
      const token = getToken();
      const res = await axios.put(
        `${backend_Url}/api/employee/jobs/${job._id}/status`,
        { status: "Completed" },
        { headers: { "x-auth-token": token } },
      );

      if (res.data.success) {
        toast.success("Job marked as completed!");
        fetchJobs(); // Refresh list
        setSelectedJob(null); // Close modal
      }
    } catch (error) {
      console.error("Update job error:", error);
      toast.error("Failed to update job status");
    } finally {
      setUpdating(false);
    }
  };

  // ✅ STEP 5: Star display
  const renderStars = (rating) => {
    return [...Array(5)].map((_, i) => (
      <Star
        key={i}
        size={16}
        className={i < rating ? "star-filled" : "star-empty"}
        fill={i < rating ? "#f59e0b" : "none"}
        color={i < rating ? "#f59e0b" : "#d1d5db"}
      />
    ));
  };

  // ===== LOADING STATE =====
  // if (loading) {
  //   return (
  //     <div className="employee_jobs">
  //       <main className="employee_jobs_main">
  //         <div className="loading-container">
  //           <h2>Loading jobs...</h2>
  //         </div>
  //       </main>
  //     </div>
  //   );
  // }

  // ===== ERROR STATE =====
  // if (error) {
  //   return (
  //     <div className="employee_jobs">
  //       <main className="employee_jobs_main">
  //         <div className="error-container">
  //           <h2>⚠️ {error}</h2>
  //           <button onClick={fetchJobs} className="retry-btn">
  //             Retry
  //           </button>
  //         </div>
  //       </main>
  //     </div>
  //   );
  // }

  // ✅ Active/Completed counts from REAL data
  const activeCount = jobs.filter((j) => j.status !== "Completed").length;
  const completedCount = jobs.filter((j) => j.status === "Completed").length;

  return (
    <div className="employee_jobs">
      <main className="employee_jobs_main">
        <header className="employee_jobs_header">
          <h1 className="employee_jobs_title">Job Management</h1>
          <p className="employee_jobs_subtitle">
            Manage your active and completed jobs
          </p>
        </header>

        {/* Tabs Section */}
        <section className="employee_jobs_tabs_section">
          <div className="employee_card">
            <div className="employee_tabs">
              <button
                onClick={() => setActiveTab("active")}
                className={`employee_tab_button ${activeTab === "active" ? "employee_tab_active" : ""}`}
              >
                <CheckCircle size={18} />
                Active Jobs ({activeTab === "active" ? jobs.length : 0})
              </button>
              <button
                onClick={() => setActiveTab("completed")}
                className={`employee_tab_button ${activeTab === "completed" ? "employee_tab_active" : ""}`}
              >
                <AlertCircle size={18} />
                Completed Jobs ({activeTab === "completed" ? jobs.length : 0})
              </button>
            </div>

            {/* Job List */}
            <div className="employee_jobs_list">
              {jobs.length === 0 ? (
                <div className="employee_empty_state">
                  <p>No {activeTab} jobs found</p>
                </div>
              ) : (
                <div className="employee_jobs_grid">
                  {jobs.map((job) => (
                    <article key={job._id} className="employee_job_card">
                      <div className="employee_job_header">
                        <div>
                          <h3 className="employee_job_title">{job.title}</h3>
                          <p className="employee_job_client">
                            Client: {job.client}
                          </p>
                        </div>
                        <div className="employee_job_badges">
                          <span
                            className={`employee_status_badge employee_status_${job.status.toLowerCase()}`}
                          >
                            {job.status}
                          </span>
                          <span className="employee_payment_badge">
                            ${job.payment}
                          </span>
                        </div>
                      </div>

                      <div className="employee_job_details">
                        <div className="employee_job_detail">
                          <Calendar size={14} />
                          <span>{job.date}</span>
                        </div>
                        <div className="employee_job_detail">
                          <Clock size={14} />
                          <span>{job.time}</span>
                        </div>
                        <div className="employee_job_detail">
                          <MapPin size={14} />
                          <span>{job.location}</span>
                        </div>
                        <div className="employee_job_detail">
                          <DollarSign size={14} />
                          <span>${job.payment}</span>
                        </div>
                      </div>

                      {job.status === "Completed" && job.rating && (
                        <div className="employee_job_rating">
                          <span>Rating: </span>
                          {renderStars(job.rating)}
                        </div>
                      )}

                      <div className="employee_job_actions">
                        <button
                          onClick={() => setSelectedJob(job)}
                          className="employee_btn employee_btn_primary"
                        >
                          View Details
                        </button>
                        {job.status !== "Completed" && (
                          <button
                            onClick={() => handleMarkComplete(job)}
                            className="employee_btn employee_btn_success"
                            disabled={updating}
                          >
                            {updating ? "Updating..." : "Mark Complete"}
                          </button>
                        )}
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>
      </main>

      {/* Job Details Modal (same as before but with real data) */}
      {selectedJob && (
        <div
          className="employee_modal_overlay"
          onClick={() => setSelectedJob(null)}
        >
          <div className="employee_modal" onClick={(e) => e.stopPropagation()}>
            <div className="employee_modal_header">
              <h2>{selectedJob.title}</h2>
              <button onClick={() => setSelectedJob(null)}>
                <X size={24} />
              </button>
            </div>
            <div className="employee_modal_body">
              <div className="employee_info_group">
                <label>Client</label>
                <p>{selectedJob.client}</p>
              </div>
              <div className="employee_info_group">
                <label>Date & Time</label>
                <p>
                  {selectedJob.date} • {selectedJob.time}
                </p>
              </div>
              <div className="employee_info_group">
                <label>Location</label>
                <p>{selectedJob.location}</p>
              </div>
              <div className="employee_info_group">
                <label>Payment</label>
                <p className="employee_payment_highlight">
                  ${selectedJob.payment}
                </p>
              </div>
              {selectedJob.description && (
                <div className="employee_info_group">
                  <label>Description</label>
                  <p>{selectedJob.description}</p>
                </div>
              )}
              <div className="employee_info_group">
                <label>Status</label>
                <span
                  className={`employee_status_badge employee_status_${selectedJob.status.toLowerCase()}`}
                >
                  {selectedJob.status}
                </span>
              </div>
              {selectedJob.status !== "Completed" && (
                <button
                  onClick={() => handleMarkComplete(selectedJob)}
                  className="employee_btn employee_btn_success"
                  style={{ marginTop: "16px", width: "100%" }}
                  disabled={updating}
                >
                  {updating ? "Updating..." : "Mark as Completed"}
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export { JobList };
