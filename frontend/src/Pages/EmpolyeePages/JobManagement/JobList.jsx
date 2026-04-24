import React, { useState } from "react";
import {
  Calendar,
  MapPin,
  Clock,
  DollarSign,
  X,
  Phone,
  MessageCircle,
  CheckCircle,
  AlertCircle,
} from "lucide-react";
import "./JobList.css";
import { EmpSideBar } from "../../../Components/Dashboard_Components/EmpolyeeDashboard/SideBarEmployee/EmpSideBar";

const JobList = () => {
  const [activeTab, setActiveTab] = useState("active");
  const [selectedJob, setSelectedJob] = useState(null);

  const activeJobs = [
    {
      id: 1,
      title: "Residential Cleaning",
      client: "Sarah Johnson",
      date: "March 2, 2026",
      time: "10:00 AM - 2:00 PM",
      location: "123 Oak Street, New York, NY",
      payment: 120,
      status: "Confirmed",
      description:
        "General house cleaning including kitchen, bathrooms, and living areas.",
    },
    {
      id: 2,
      title: "Office Cleaning",
      client: "Tech Corp",
      date: "March 3, 2026",
      time: "6:00 PM - 9:00 PM",
      location: "456 Business Plaza, New York, NY",
      payment: 150,
      status: "Confirmed",
      description: "Evening office cleaning for tech company workspace.",
    },
    {
      id: 3,
      title: "Deep Cleaning",
      client: "Mike Chen",
      date: "March 5, 2026",
      time: "9:00 AM - 5:00 PM",
      location: "789 Maple Ave, New York, NY",
      payment: 250,
      status: "Pending",
      description:
        "Comprehensive deep cleaning of entire house including carpets.",
    },
  ];

  const completedJobs = [
    {
      id: 4,
      title: "Residential Cleaning",
      client: "Emma Wilson",
      date: "March 1, 2026",
      time: "2:00 PM - 5:00 PM",
      location: "321 Pine Street, New York, NY",
      payment: 120,
      status: "Completed",
      rating: 5,
    },
    {
      id: 5,
      title: "Office Cleaning",
      client: "Business Plaza",
      date: "Feb 28, 2026",
      time: "7:00 PM - 10:00 PM",
      location: "654 Corporate Drive, New York, NY",
      payment: 150,
      status: "Completed",
      rating: 5,
    },
    {
      id: 6,
      title: "Deep Cleaning",
      client: "Lisa Anderson",
      date: "Feb 25, 2026",
      time: "10:00 AM - 6:00 PM",
      location: "987 Cedar Lane, New York, NY",
      payment: 250,
      status: "Completed",
      rating: 4,
    },
  ];

  const displayJobs = activeTab === "active" ? activeJobs : completedJobs;

  // Placeholder functionality
  const handleViewDetails = (job) => {
    setSelectedJob(job);
  };

  const handleRequestChange = () => {
    alert(
      "Functionality: Request Change - This would open a form to request job changes.",
    );
  };

  const handleContactClient = (client) => {
    alert(
      `Functionality: Contact Client - This would open chat with ${client}`,
    );
  };

  const handleMarkComplete = (job) => {
    alert(
      `Functionality: Mark "${job.title}" as complete - This would update job status.`,
    );
  };

  const handleCloseModal = () => {
    setSelectedJob(null);
  };
  return (
    <>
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
                  className={`employee_tab_button ${
                    activeTab === "active" ? "employee_tab_active" : ""
                  }`}
                >
                  <CheckCircle size={18} />
                  Active Jobs ({activeJobs.length})
                </button>
                <button
                  onClick={() => setActiveTab("completed")}
                  className={`employee_tab_button ${
                    activeTab === "completed" ? "employee_tab_active" : ""
                  }`}
                >
                  <AlertCircle size={18} />
                  Completed Jobs ({completedJobs.length})
                </button>
              </div>

              {/* Job List */}
              <div className="employee_jobs_list">
                {displayJobs.length === 0 ? (
                  <div className="employee_empty_state">
                    <p>No jobs found</p>
                  </div>
                ) : (
                  <div className="employee_jobs_grid">
                    {displayJobs.map((job) => (
                      <article key={job.id} className="employee_job_card">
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
                            <Calendar className="employee_detail_icon" />
                            <span>{job.date}</span>
                          </div>
                          <div className="employee_job_detail">
                            <Clock className="employee_detail_icon" />
                            <span>{job.time}</span>
                          </div>
                          <div className="employee_job_detail">
                            <MapPin className="employee_detail_icon" />
                            <span>{job.location}</span>
                          </div>
                          <div className="employee_job_detail">
                            <DollarSign className="employee_detail_icon" />
                            <span>${job.payment}</span>
                          </div>
                        </div>

                        {activeTab === "completed" && job.rating && (
                          <div className="employee_job_rating">
                            <span className="employee_rating_label">
                              Your Rating:{" "}
                            </span>
                            <div className="employee_stars">
                              {[...Array(5)].map((_, i) => (
                                <span
                                  key={i}
                                  className={`employee_star ${i < job.rating ? "employee_star_filled" : ""}`}
                                >
                                  ★
                                </span>
                              ))}
                            </div>
                          </div>
                        )}

                        <div className="employee_job_actions">
                          <button
                            onClick={() => handleViewDetails(job)}
                            className="employee_btn employee_btn_primary"
                          >
                            View Details
                          </button>
                          {activeTab === "active" && (
                            <button
                              onClick={() => handleMarkComplete(job)}
                              className="employee_btn employee_btn_success"
                            >
                              Mark Complete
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

        {/* Job Details Modal */}
        {selectedJob && (
          <div className="employee_modal_overlay" onClick={handleCloseModal}>
            <div
              className="employee_modal"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="employee_modal_header">
                <h2 className="employee_modal_title">{selectedJob.title}</h2>
                <button
                  onClick={handleCloseModal}
                  className="employee_modal_close"
                >
                  <X size={24} />
                </button>
              </div>

              <div className="employee_modal_body">
                <div className="employee_info_group">
                  <label className="employee_info_label">Client</label>
                  <p className="employee_info_value">{selectedJob.client}</p>
                </div>

                <div className="employee_info_group">
                  <label className="employee_info_label">Date & Time</label>
                  <p className="employee_info_value">
                    {selectedJob.date} • {selectedJob.time}
                  </p>
                </div>

                <div className="employee_info_group">
                  <label className="employee_info_label">Location</label>
                  <p className="employee_info_value">{selectedJob.location}</p>
                </div>

                <div className="employee_info_group">
                  <label className="employee_info_label">Payment</label>
                  <p className="employee_info_value employee_payment_highlight">
                    ${selectedJob.payment}
                  </p>
                </div>

                {selectedJob.description && (
                  <div className="employee_info_group">
                    <label className="employee_info_label">Description</label>
                    <p className="employee_info_value">
                      {selectedJob.description}
                    </p>
                  </div>
                )}

                <div className="employee_info_group">
                  <label className="employee_info_label">Status</label>
                  <span
                    className={`employee_status_badge employee_status_${selectedJob.status.toLowerCase()}`}
                  >
                    {selectedJob.status}
                  </span>
                </div>

                {activeTab === "active" && (
                  <div className="employee_modal_actions">
                    <button
                      onClick={handleRequestChange}
                      className="employee_btn employee_btn_outline"
                    >
                      Request Change
                    </button>
                    <button
                      onClick={() => handleContactClient(selectedJob.client)}
                      className="employee_btn employee_btn_primary"
                    >
                      <Phone size={16} />
                      Contact Client
                    </button>
                  </div>
                )}

                {activeTab === "completed" && selectedJob.rating && (
                  <div className="employee_info_group">
                    <label className="employee_info_label">
                      Rating Received
                    </label>
                    <div className="employee_stars_large">
                      {[...Array(5)].map((_, i) => (
                        <span
                          key={i}
                          className={`employee_star_large ${i < selectedJob.rating ? "employee_star_filled" : ""}`}
                        >
                          ★
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export { JobList };
