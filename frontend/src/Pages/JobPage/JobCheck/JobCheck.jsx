import { useState } from "react";
import {
  Search,
  MapPin,
  DollarSign,
  Clock,
  Briefcase,
  Filter,
  Star,
  X,
  User,
  Users,
  Mail,
  Lock,
  Calendar,
  CheckCircle,
  TrendingUp,
  AlertCircle,
} from "lucide-react";
// import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import "./JobCheck.css";

const Jobs = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedJob, setSelectedJob] = useState(null);
  const [showUserTypeModal, setShowUserTypeModal] = useState(false);
  const [userType, setUserType] = useState(null);
  const [showApplicationForm, setShowApplicationForm] = useState(false);
  const [showEmployeeLogin, setShowEmployeeLogin] = useState(false);
  const [showEmployeeDashboard, setShowEmployeeDashboard] = useState(false);
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginError, setLoginError] = useState("");

  // Mock employee data
  const employeeData = {
    name: "John Smith",
    email: "john@example.com",
    position: "Residential Cleaning Specialist",
    company: "Sparkle Clean Pro",
    employeeId: "EMP-2024-001",
    joinDate: "January 15, 2024",
    hoursWorked: 156,
    earnings: "$3,900",
    upcomingShifts: [
      {
        date: "March 1, 2026",
        time: "9:00 AM - 5:00 PM",
        location: "Downtown Office Complex",
      },
      {
        date: "March 3, 2026",
        time: "10:00 AM - 3:00 PM",
        location: "Residential - Oak Street",
      },
      {
        date: "March 5, 2026",
        time: "8:00 AM - 4:00 PM",
        location: "Commercial Building",
      },
    ],
    completedJobs: 45,
    rating: 4.9,
    reviews: 38,
  };

  const jobs = [
    {
      id: 1,
      title: "Residential Cleaning Specialist",
      company: "Sparkle Clean Pro",
      location: "New York, NY",
      type: "Full-time",
      salary: "$35,000 - $45,000/year",
      posted: "2 days ago",
      description:
        "We're looking for experienced residential cleaning specialists to join our growing team. You'll be responsible for providing high-quality cleaning services to our residential clients.",
      requirements: [
        "1+ years of cleaning experience",
        "Reliable transportation",
        "Attention to detail",
        "Good communication skills",
      ],
      benefits: [
        "Health insurance",
        "Paid time off",
        "Flexible schedule",
        "Equipment provided",
      ],
    },
    {
      id: 2,
      title: "Commercial Cleaning Supervisor",
      company: "Elite Clean Services",
      location: "Los Angeles, CA",
      type: "Full-time",
      salary: "$45,000 - $55,000/year",
      posted: "1 week ago",
      description:
        "Lead a team of cleaning professionals in commercial settings. Ensure quality standards and manage daily operations.",
      requirements: [
        "3+ years of cleaning experience",
        "Leadership experience",
        "Valid driver's license",
        "Flexible with evening hours",
      ],
      benefits: [
        "Health & dental insurance",
        "401(k) matching",
        "Paid holidays",
        "Career advancement",
      ],
    },
    {
      id: 3,
      title: "Part-Time House Cleaner",
      company: "Fresh Start Cleaning",
      location: "Chicago, IL",
      type: "Part-time",
      salary: "$18 - $25/hour",
      posted: "3 days ago",
      description:
        "Flexible part-time position for reliable individuals. Perfect for those looking for supplemental income with a flexible schedule.",
      requirements: [
        "Previous cleaning experience preferred",
        "Must pass background check",
        "Own transportation",
        "Weekend availability",
      ],
      benefits: [
        "Flexible hours",
        "Weekly pay",
        "Tips allowed",
        "Training provided",
      ],
    },
    {
      id: 4,
      title: "Deep Cleaning Technician",
      company: "Pro Clean Solutions",
      location: "Houston, TX",
      type: "Full-time",
      salary: "$38,000 - $48,000/year",
      posted: "5 days ago",
      description:
        "Specialized role focusing on deep cleaning projects including move-in/out and post-construction cleaning.",
      requirements: [
        "2+ years of experience",
        "Physical stamina",
        "Knowledge of cleaning chemicals",
        "Problem-solving skills",
      ],
      benefits: [
        "Health insurance",
        "Paid training",
        "Company vehicle",
        "Performance bonuses",
      ],
    },
    {
      id: 5,
      title: "Office Cleaning Professional",
      company: "Clean Office Co",
      location: "Miami, FL",
      type: "Part-time",
      salary: "$16 - $22/hour",
      posted: "1 day ago",
      description:
        "Evening office cleaning position in downtown Miami. Join our team and help maintain professional office spaces.",
      requirements: [
        "No experience necessary",
        "Available evenings",
        "Reliable and punctual",
        "Team player",
      ],
      benefits: [
        "Consistent schedule",
        "On-the-job training",
        "Weekly pay",
        "Advancement opportunities",
      ],
    },
  ];

  const filteredJobs = jobs.filter(
    (job) =>
      job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.location.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const handleJobClick = (jobId) => {
    setSelectedJob(jobId);
  };

  const handleApplyClick = () => {
    setShowUserTypeModal(true);
  };

  const handleUserTypeSelect = (type) => {
    setUserType(type);
    setShowUserTypeModal(false);
    if (type === "candidate") {
      setShowApplicationForm(true);
    } else {
      setShowEmployeeLogin(true);
    }
  };

  const handleEmployeeLogin = (e) => {
    e.preventDefault();
    // Mock validation - in production, this would be an API call
    if (loginEmail === "john@example.com" && loginPassword === "password") {
      setShowEmployeeLogin(false);
      setShowEmployeeDashboard(true);
      setLoginError("");
    } else {
      setLoginError(
        "Invalid email or password. Try: john@example.com / password",
      );
    }
  };

  const closeAllModals = () => {
    setShowUserTypeModal(false);
    setShowApplicationForm(false);
    setShowEmployeeLogin(false);
    setShowEmployeeDashboard(false);
    setUserType(null);
    setLoginEmail("");
    setLoginPassword("");
    setLoginError("");
  };

  return (
    <div className="jobs-container">
      {/* Hero Section */}
      <section className="jobs-hero">
        <div className="jobs-hero-inner">
          <div className="jobs-hero-content">
            <h1 className="jobs-hero-title">Find Your Next Opportunity</h1>
            <p className="jobs-hero-subtitle">
              Discover cleaning service jobs in your area. Full-time, part-time,
              and flexible positions available.
            </p>
          </div>
        </div>
      </section>

      {/* Search Section */}
      <section className="jobs-search-section">
        <div className="jobs-search-inner">
          <div className="jobs-search-row">
            <div className="jobs-search-input-wrapper">
              <Search className="jobs-search-icon" />
              <input
                type="text"
                placeholder="Search jobs, companies, or locations..."
                className="jobs-search-input"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <button className="jobs-filter-btn">
              <Filter className="jobs-filter-icon" />
              Filters
            </button>
          </div>

          <div className="jobs-filter-chips">
            <button className="jobs-chip jobs-chip-active">Full-time</button>
            <button className="jobs-chip">Part-time</button>
            <button className="jobs-chip">Remote</button>
            <button className="jobs-chip">Entry Level</button>
          </div>
        </div>
      </section>

      {/* Jobs Listing */}
      <section className="jobs-listing-section">
        <div className="jobs-listing-inner">
          <div className="jobs-listing-header">
            <h2 className="jobs-listing-title">
              {filteredJobs.length} Jobs Available
            </h2>
            <select className="jobs-sort-select">
              <option>Most Recent</option>
              <option>Highest Salary</option>
              <option>Closest Location</option>
            </select>
          </div>

          <div className="jobs-listing-grid">
            {/* Job Cards */}
            <div className="jobs-cards-column">
              {filteredJobs.map((job) => (
                <div
                  key={job.id}
                  onClick={() => handleJobClick(job.id)}
                  className={`jobs-card ${
                    selectedJob === job.id ? "jobs-card-selected" : ""
                  }`}
                >
                  <div className="jobs-card-header">
                    <div>
                      <h3 className="jobs-card-title">{job.title}</h3>
                      <p className="jobs-card-company">{job.company}</p>
                    </div>
                    <span className="jobs-card-type">{job.type}</span>
                  </div>

                  <div className="jobs-card-details">
                    <div className="jobs-card-detail">
                      <MapPin className="jobs-card-icon" />
                      {job.location}
                    </div>
                    <div className="jobs-card-detail">
                      <DollarSign className="jobs-card-icon" />
                      {job.salary}
                    </div>
                    <div className="jobs-card-detail">
                      <Clock className="jobs-card-icon" />
                      {job.posted}
                    </div>
                  </div>

                  <p className="jobs-card-description">{job.description}</p>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleApplyClick();
                    }}
                    className="jobs-apply-btn"
                  >
                    Apply Now
                  </button>
                </div>
              ))}
            </div>

            {/* Job Details Sidebar */}
            {selectedJob && (
              <div className="jobs-sidebar">
                <div className="jobs-sidebar-content">
                  {(() => {
                    const job = jobs.find((j) => j.id === selectedJob);
                    if (!job) return null;
                    return (
                      <>
                        <h3 className="jobs-sidebar-title">{job.title}</h3>
                        <p className="jobs-sidebar-company">{job.company}</p>

                        <div className="jobs-sidebar-info">
                          <div className="jobs-sidebar-info-item">
                            <MapPin className="jobs-sidebar-icon" />
                            {job.location}
                          </div>
                          <div className="jobs-sidebar-info-item">
                            <DollarSign className="jobs-sidebar-icon" />
                            {job.salary}
                          </div>
                          <div className="jobs-sidebar-info-item">
                            <Briefcase className="jobs-sidebar-icon" />
                            {job.type}
                          </div>
                          <div className="jobs-sidebar-info-item">
                            <Clock className="jobs-sidebar-icon" />
                            Posted {job.posted}
                          </div>
                        </div>

                        <div className="jobs-sidebar-section">
                          <h4 className="jobs-sidebar-section-title">
                            Description
                          </h4>
                          <p className="jobs-sidebar-text">{job.description}</p>
                        </div>

                        <div className="jobs-sidebar-section">
                          <h4 className="jobs-sidebar-section-title">
                            Requirements
                          </h4>
                          <ul className="jobs-sidebar-list">
                            {job.requirements.map((req, idx) => (
                              <li key={idx} className="jobs-sidebar-list-item">
                                <span className="jobs-sidebar-bullet">•</span>
                                {req}
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="jobs-sidebar-section">
                          <h4 className="jobs-sidebar-section-title">
                            Benefits
                          </h4>
                          <ul className="jobs-sidebar-list">
                            {job.benefits.map((benefit, idx) => (
                              <li key={idx} className="jobs-sidebar-list-item">
                                <span className="jobs-sidebar-bullet">•</span>
                                {benefit}
                              </li>
                            ))}
                          </ul>
                        </div>

                        <button
                          onClick={handleApplyClick}
                          className="jobs-sidebar-apply-btn"
                        >
                          Apply Now
                        </button>
                        <button className="jobs-sidebar-save-btn">
                          Save Job
                        </button>
                      </>
                    );
                  })()}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* User Type Selection Modal */}
      {showUserTypeModal && (
        <div className="jobs-modal-overlay">
          <div className="jobs-modal jobs-modal-sm">
            <button onClick={closeAllModals} className="jobs-modal-close">
              <X className="jobs-modal-close-icon" />
            </button>

            <h2 className="jobs-modal-title">Select Your Role</h2>
            <p className="jobs-modal-subtitle">
              Are you applying as a new candidate or an existing employee?
            </p>

            <div className="jobs-modal-options">
              <button
                onClick={() => handleUserTypeSelect("candidate")}
                className="jobs-modal-option jobs-modal-option-candidate"
              >
                <div className="jobs-modal-option-icon jobs-modal-option-icon-green">
                  <User className="jobs-modal-option-icon-svg" />
                </div>
                <div>
                  <h3 className="jobs-modal-option-title">
                    Apply as Candidate
                  </h3>
                  <p className="jobs-modal-option-text">
                    Submit your application for this position
                  </p>
                </div>
              </button>

              <button
                onClick={() => handleUserTypeSelect("employee")}
                className="jobs-modal-option jobs-modal-option-employee"
              >
                <div className="jobs-modal-option-icon jobs-modal-option-icon-blue">
                  <Users className="jobs-modal-option-icon-svg" />
                </div>
                <div>
                  <h3 className="jobs-modal-option-title">
                    Employee Dashboard
                  </h3>
                  <p className="jobs-modal-option-text">
                    Access your employee account
                  </p>
                </div>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Application Form Modal */}
      {showApplicationForm && (
        <div className="jobs-modal-overlay">
          <div className="jobs-modal jobs-modal-lg">
            <button onClick={closeAllModals} className="jobs-modal-close">
              <X className="jobs-modal-close-icon" />
            </button>

            <h2 className="jobs-modal-title">Job Application Form</h2>

            <form className="jobs-form">
              <div className="jobs-form-row">
                <div className="jobs-form-group">
                  <label className="jobs-form-label">First Name *</label>
                  <input
                    type="text"
                    className="jobs-form-input"
                    placeholder="John"
                    required
                  />
                </div>
                <div className="jobs-form-group">
                  <label className="jobs-form-label">Last Name *</label>
                  <input
                    type="text"
                    className="jobs-form-input"
                    placeholder="Doe"
                    required
                  />
                </div>
              </div>

              <div className="jobs-form-group">
                <label className="jobs-form-label">Email *</label>
                <input
                  type="email"
                  className="jobs-form-input"
                  placeholder="john@example.com"
                  required
                />
              </div>

              <div className="jobs-form-group">
                <label className="jobs-form-label">Phone Number *</label>
                <input
                  type="tel"
                  className="jobs-form-input"
                  placeholder="+1 (555) 000-0000"
                  required
                />
              </div>

              <div className="jobs-form-group">
                <label className="jobs-form-label">Years of Experience *</label>
                <select className="jobs-form-select" required>
                  <option value="">Select...</option>
                  <option value="0-1">0-1 years</option>
                  <option value="1-3">1-3 years</option>
                  <option value="3-5">3-5 years</option>
                  <option value="5+">5+ years</option>
                </select>
              </div>

              <div className="jobs-form-group">
                <label className="jobs-form-label">Cover Letter *</label>
                <textarea
                  className="jobs-form-textarea"
                  rows={4}
                  placeholder="Tell us why you're a great fit for this position..."
                  required
                />
              </div>

              <div className="jobs-form-group">
                <label className="jobs-form-label">Upload Resume (PDF) *</label>
                <input
                  type="file"
                  accept=".pdf"
                  className="jobs-form-file"
                  required
                />
              </div>

              <div className="jobs-form-actions">
                <button
                  type="button"
                  onClick={closeAllModals}
                  className="jobs-form-cancel-btn"
                >
                  Cancel
                </button>
                <button type="submit" className="jobs-form-submit-btn">
                  Submit Application
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Employee Login Modal */}
      {showEmployeeLogin && (
        <div className="jobs-modal-overlay">
          <div className="jobs-modal jobs-modal-sm">
            <button onClick={closeAllModals} className="jobs-modal-close">
              <X className="jobs-modal-close-icon" />
            </button>

            <div className="jobs-login-header">
              <div className="jobs-login-icon">
                <Users className="jobs-login-icon-svg" />
              </div>
              <h2 className="jobs-modal-title">Employee Login</h2>
              <p className="jobs-modal-subtitle">
                Access your employee dashboard
              </p>
            </div>

            <form onSubmit={handleEmployeeLogin} className="jobs-form">
              {loginError && (
                <div className="jobs-error-message">
                  <AlertCircle className="jobs-error-icon" />
                  <p className="jobs-error-text">{loginError}</p>
                </div>
              )}

              <div className="jobs-form-group">
                <label className="jobs-form-label">Email Address</label>
                <div className="jobs-input-icon-wrapper">
                  <Mail className="jobs-input-icon" />
                  <input
                    type="email"
                    className="jobs-input-with-icon"
                    placeholder="your.email@example.com"
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="jobs-form-group">
                <label className="jobs-form-label">Password</label>
                <div className="jobs-input-icon-wrapper">
                  <Lock className="jobs-input-icon" />
                  <input
                    type="password"
                    className="jobs-input-with-icon"
                    placeholder="Enter your password"
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="jobs-login-options">
                <label className="jobs-checkbox">
                  <input type="checkbox" className="jobs-checkbox-input" />
                  Remember me
                </label>
                <a href="#" className="jobs-forgot-link">
                  Forgot password?
                </a>
              </div>

              <button type="submit" className="jobs-login-submit-btn">
                Login to Dashboard
              </button>

              <p className="jobs-demo-text">
                Demo: use john@example.com / password
              </p>
            </form>
          </div>
        </div>
      )}

      {/* Employee Dashboard Modal */}
      {showEmployeeDashboard && (
        <div className="jobs-modal-overlay">
          <div className="jobs-modal jobs-modal-xl">
            <button onClick={closeAllModals} className="jobs-modal-close">
              <X className="jobs-modal-close-icon" />
            </button>

            <div className="jobs-dashboard-header">
              <h2 className="jobs-dashboard-title">Employee Dashboard</h2>
              <p className="jobs-dashboard-subtitle">
                Welcome back, {employeeData.name}!
              </p>
            </div>

            {/* Stats Grid */}
            <div className="jobs-stats-grid">
              <div className="jobs-stat-card jobs-stat-card-blue">
                <div className="jobs-stat-icon-wrapper">
                  <Clock className="jobs-stat-icon" />
                  <span className="jobs-stat-label">Hours Worked</span>
                </div>
                <div className="jobs-stat-value">
                  {employeeData.hoursWorked}
                </div>
              </div>

              <div className="jobs-stat-card jobs-stat-card-green">
                <div className="jobs-stat-icon-wrapper">
                  <DollarSign className="jobs-stat-icon" />
                  <span className="jobs-stat-label">Total Earnings</span>
                </div>
                <div className="jobs-stat-value">{employeeData.earnings}</div>
              </div>

              <div className="jobs-stat-card jobs-stat-card-purple">
                <div className="jobs-stat-icon-wrapper">
                  <CheckCircle className="jobs-stat-icon" />
                  <span className="jobs-stat-label">Completed Jobs</span>
                </div>
                <div className="jobs-stat-value">
                  {employeeData.completedJobs}
                </div>
              </div>

              <div className="jobs-stat-card jobs-stat-card-orange">
                <div className="jobs-stat-icon-wrapper">
                  <Star className="jobs-stat-icon" />
                  <span className="jobs-stat-label">Rating</span>
                </div>
                <div className="jobs-stat-value">{employeeData.rating}</div>
              </div>
            </div>

            <div className="jobs-dashboard-grid">
              {/* Employee Info */}
              <div className="jobs-info-card">
                <h3 className="jobs-info-card-title">Employee Information</h3>
                <div className="jobs-info-list">
                  <div>
                    <span className="jobs-info-label">Employee ID</span>
                    <p className="jobs-info-value">{employeeData.employeeId}</p>
                  </div>
                  <div>
                    <span className="jobs-info-label">Position</span>
                    <p className="jobs-info-value">{employeeData.position}</p>
                  </div>
                  <div>
                    <span className="jobs-info-label">Company</span>
                    <p className="jobs-info-value">{employeeData.company}</p>
                  </div>
                  <div>
                    <span className="jobs-info-label">Email</span>
                    <p className="jobs-info-value">{employeeData.email}</p>
                  </div>
                  <div>
                    <span className="jobs-info-label">Join Date</span>
                    <p className="jobs-info-value">{employeeData.joinDate}</p>
                  </div>
                </div>
              </div>

              {/* Upcoming Shifts */}
              <div className="jobs-shifts-card">
                <h3 className="jobs-info-card-title">Upcoming Shifts</h3>
                <div className="jobs-shifts-list">
                  {employeeData.upcomingShifts.map((shift, idx) => (
                    <div key={idx} className="jobs-shift-item">
                      <Calendar className="jobs-shift-icon" />
                      <div>
                        <p className="jobs-shift-date">{shift.date}</p>
                        <p className="jobs-shift-time">{shift.time}</p>
                        <p className="jobs-shift-location">{shift.location}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Performance */}
            <div className="jobs-performance-card">
              <h3 className="jobs-info-card-title">Performance Overview</h3>
              <div className="jobs-performance-grid">
                <div>
                  <div className="jobs-performance-header">
                    <span className="jobs-performance-label">
                      Customer Satisfaction
                    </span>
                    <span className="jobs-performance-value">98%</span>
                  </div>
                  <div className="jobs-progress-bar">
                    <div
                      className="jobs-progress-fill jobs-progress-fill-green"
                      style={{ width: "98%" }}
                    ></div>
                  </div>
                </div>
                <div>
                  <div className="jobs-performance-header">
                    <span className="jobs-performance-label">
                      On-Time Performance
                    </span>
                    <span className="jobs-performance-value">96%</span>
                  </div>
                  <div className="jobs-progress-bar">
                    <div
                      className="jobs-progress-fill jobs-progress-fill-blue"
                      style={{ width: "96%" }}
                    ></div>
                  </div>
                </div>
                <div>
                  <div className="jobs-performance-header">
                    <span className="jobs-performance-label">
                      Quality Score
                    </span>
                    <span className="jobs-performance-value">94%</span>
                  </div>
                  <div className="jobs-progress-bar">
                    <div
                      className="jobs-progress-fill jobs-progress-fill-purple"
                      style={{ width: "94%" }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Career Resources CTA */}
      <section className="jobs-cta-section">
        <div className="jobs-cta-inner">
          <div className="jobs-cta-card">
            <h2 className="jobs-cta-title">Need Help With Your Application?</h2>
            <p className="jobs-cta-subtitle">
              Check out our career development tools to improve your chances
            </p>
            <div className="jobs-cta-buttons">
              <a href="/cv-builder" className="jobs-cta-primary">
                Build Your CV
              </a>
              <a href="/training" className="jobs-cta-secondary">
                Get Training
              </a>
              <a href="/interview-prep" className="jobs-cta-secondary">
                Interview Prep
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export { Jobs };
