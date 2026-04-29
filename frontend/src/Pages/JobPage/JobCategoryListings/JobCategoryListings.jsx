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
  Star,
  X,
  ChevronLeft,
  CheckCircle,
  AlertCircle,
} from "lucide-react";
import "./JobCategoryListings.css";

const JobCategoryListings = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const categoryId = searchParams.get("category") || "all";

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedJob, setSelectedJob] = useState(null);
  const [showApplicationForm, setShowApplicationForm] = useState(false);
  const [applicationSuccess, setApplicationSuccess] = useState(false);
  const [formErrors, setFormErrors] = useState({});

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    experience: "",
    skills: "",
    coverMessage: "",
    resume: null,
  });

  const categoryNames = {
    cleaning: "Cleaning Jobs",
    fumigation: "Fumigation Jobs",
    cooking: "Cooking Jobs",
    laundry: "Laundry Jobs",
    babysitting: "Babysitting Jobs",
    "elderly-care": "Elderly Care Jobs",
    "other-services": "Other Service Jobs",
  };

  const jobs = [
    {
      id: 1,
      title: "Residential Cleaning Specialist",
      category: "cleaning",
      company: "Sparkle Clean Pro",
      location: "New York, NY",
      type: "Full-time",
      salary: "$35,000 - $45,000/year",
      posted: "2 days ago",
      description:
        "We're looking for experienced residential cleaning specialists...",
      requirements: [
        "1+ years of cleaning experience",
        "Reliable transportation",
        "Attention to detail",
      ],
      applicants: 12,
    },
    {
      id: 2,
      title: "Commercial Office Cleaner",
      category: "cleaning",
      company: "Elite Clean Services",
      location: "Los Angeles, CA",
      type: "Part-time",
      salary: "$18 - $25/hour",
      posted: "1 week ago",
      description: "Join our team of professional cleaners...",
      requirements: [
        "Previous cleaning experience preferred",
        "Available evenings",
        "Reliable and punctual",
      ],
      applicants: 8,
    },
    {
      id: 3,
      title: "Deep Cleaning Technician",
      category: "cleaning",
      company: "Pro Clean Solutions",
      location: "Houston, TX",
      type: "Full-time",
      salary: "$38,000 - $48,000/year",
      posted: "3 days ago",
      description: "Specialized role focusing on deep cleaning projects...",
      requirements: [
        "2+ years of experience",
        "Physical stamina",
        "Knowledge of cleaning chemicals",
      ],
      applicants: 15,
    },
    {
      id: 4,
      title: "Post-Construction Cleaning Specialist",
      category: "cleaning",
      company: "BuildClean Co",
      location: "Chicago, IL",
      type: "Contract",
      salary: "$22 - $30/hour",
      posted: "5 days ago",
      description: "Clean newly constructed or renovated buildings...",
      requirements: [
        "Experience with construction sites",
        "Own transportation",
        "Safety-conscious",
      ],
      applicants: 6,
    },
    {
      id: 5,
      title: "Pest Control Technician",
      category: "fumigation",
      company: "BugFree Solutions",
      location: "Miami, FL",
      type: "Full-time",
      salary: "$40,000 - $50,000/year",
      posted: "1 day ago",
      description: "Apply pest control treatments...",
      requirements: [
        "Pest control certification",
        "Valid driver's license",
        "Customer service skills",
      ],
      applicants: 10,
    },
    {
      id: 6,
      title: "Termite Treatment Specialist",
      category: "fumigation",
      company: "Termite Guard Pro",
      location: "Phoenix, AZ",
      type: "Full-time",
      salary: "$45,000 - $55,000/year",
      posted: "4 days ago",
      description: "Specialize in termite inspection...",
      requirements: [
        "3+ years pest control experience",
        "Termite certification",
        "Problem-solving skills",
      ],
      applicants: 7,
    },
    {
      id: 7,
      title: "Rodent Control Expert",
      category: "fumigation",
      company: "Urban Pest Control",
      location: "Seattle, WA",
      type: "Full-time",
      salary: "$42,000 - $52,000/year",
      posted: "1 week ago",
      description: "Handle rodent problems...",
      requirements: [
        "Pest control license",
        "Experience with rodents",
        "Strong communication",
      ],
      applicants: 9,
    },
    {
      id: 8,
      title: "Private Home Chef",
      category: "cooking",
      company: "Gourmet Home Services",
      location: "San Francisco, CA",
      type: "Full-time",
      salary: "$50,000 - $65,000/year",
      posted: "3 days ago",
      description: "Prepare daily meals for a private household...",
      requirements: [
        "Culinary training or 5+ years experience",
        "Knowledge of various cuisines",
        "Meal planning skills",
      ],
      applicants: 14,
    },
    {
      id: 9,
      title: "Event Catering Cook",
      category: "cooking",
      company: "Premier Events Catering",
      location: "New York, NY",
      type: "Part-time",
      salary: "$25 - $35/hour",
      posted: "5 days ago",
      description: "Cook for parties, weddings, and corporate events...",
      requirements: [
        "Event cooking experience",
        "Ability to work weekends",
        "Team player",
      ],
      applicants: 18,
    },
    {
      id: 10,
      title: "Full-Time Nanny",
      category: "babysitting",
      company: "Care Connect",
      location: "Denver, CO",
      type: "Full-time",
      salary: "$40,000 - $50,000/year",
      posted: "1 day ago",
      description: "Provide comprehensive child care...",
      requirements: [
        "Childcare certification",
        "CPR certified",
        "Experience with multiple children",
      ],
      applicants: 16,
    },
    {
      id: 11,
      title: "Home Care Nurse",
      category: "elderly-care",
      company: "Senior Care Plus",
      location: "Philadelphia, PA",
      type: "Full-time",
      salary: "$55,000 - $68,000/year",
      posted: "2 days ago",
      description: "Provide basic medical and health support...",
      requirements: [
        "Nursing license (LPN/RN)",
        "Experience with elderly",
        "Compassionate personality",
      ],
      applicants: 9,
    },
    {
      id: 12,
      title: "House Helper",
      category: "other-services",
      company: "Home Support Services",
      location: "Dallas, TX",
      type: "Full-time",
      salary: "$32,000 - $40,000/year",
      posted: "1 week ago",
      description: "Provide general household support...",
      requirements: [
        "Household experience",
        "Multitasking ability",
        "Reliable",
      ],
      applicants: 14,
    },
  ];

  const filteredJobs = jobs.filter((job) => {
    const matchesCategory = categoryId === "all" || job.category === categoryId;
    const matchesSearch =
      job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.location.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleJobClick = (jobId) => {
    setSelectedJob(jobId);
  };

  const handleApplyClick = (jobId) => {
    setSelectedJob(jobId);
    setShowApplicationForm(true);
    setApplicationSuccess(false);
    setFormErrors({});
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (formErrors[name]) {
      setFormErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0] || null;
    setFormData((prev) => ({ ...prev, resume: file }));
    if (formErrors.resume) {
      setFormErrors((prev) => ({ ...prev, resume: "" }));
    }
  };

  const validateForm = () => {
    const errors = {};
    if (!formData.fullName.trim()) errors.fullName = "Full name is required";
    if (!formData.email.trim()) errors.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
      errors.email = "Please enter a valid email address";
    if (!formData.phone.trim()) errors.phone = "Phone number is required";
    else if (!/^\+?[\d\s()-]{10,}$/.test(formData.phone))
      errors.phone = "Please enter a valid phone number";
    if (!formData.experience)
      errors.experience = "Please select your experience level";
    if (!formData.skills.trim())
      errors.skills = "Please list your relevant skills";
    if (!formData.coverMessage.trim())
      errors.coverMessage = "Cover message is required";
    if (!formData.resume) errors.resume = "Please upload your resume";
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    console.log("Application submitted:", formData);
    setApplicationSuccess(true);
    setTimeout(() => {
      setShowApplicationForm(false);
      setFormData({
        fullName: "",
        email: "",
        phone: "",
        experience: "",
        skills: "",
        coverMessage: "",
        resume: null,
      });
      setFormErrors({});
      setApplicationSuccess(false);
    }, 2000);
  };

  const handleCancel = () => {
    setShowApplicationForm(false);
    setFormData({
      fullName: "",
      email: "",
      phone: "",
      experience: "",
      skills: "",
      coverMessage: "",
      resume: null,
    });
    setFormErrors({});
    setApplicationSuccess(false);
  };

  const currentCategoryName = categoryNames[categoryId] || "All Jobs";
  return (
    <>
      <div className="job_listings">
        {/* Header */}
        <section className="job_listings_header">
          <div className="job_listings_header_container">
            <button
              onClick={() => navigate("/job-categories")}
              className="job_listings_back_btn"
            >
              <ChevronLeft size={20} />
              Back to Categories
            </button>
            <h1 className="job_listings_title">{currentCategoryName}</h1>
            <p className="job_listings_subtitle">
              {filteredJobs.length} positions available
            </p>
          </div>
        </section>

        {/* Search Section */}
        <section className="job_listings_search">
          <div className="job_listings_search_container">
            <div className="job_listings_search_wrapper">
              <div className="job_listings_search_input_wrapper">
                <Search className="job_listings_search_icon" />
                <input
                  type="text"
                  placeholder="Search jobs, companies, or locations..."
                  className="job_listings_search_input"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <button className="job_listings_filter_btn">
                <Filter size={20} />
                Filters
              </button>
            </div>
          </div>
        </section>

        {/* Jobs Listing */}
        <section className="job_listings_jobs">
          <div className="job_listings_jobs_container">
            <div className="job_listings_jobs_header">
              <h2 className="job_listings_jobs_count">
                {filteredJobs.length} Jobs Found
              </h2>
              <select className="job_listings_sort_select">
                <option>Most Recent</option>
                <option>Highest Salary</option>
                <option>Most Relevant</option>
              </select>
            </div>

            {filteredJobs.length > 0 ? (
              <div className="job_listings_content">
                {/* Job Cards */}
                <div className="job_listings_cards">
                  {filteredJobs.map((job) => (
                    <div
                      key={job.id}
                      onClick={() => handleJobClick(job.id)}
                      className={`job_listings_card ${selectedJob === job.id ? "active" : ""}`}
                    >
                      <div className="job_listings_card_header">
                        <div className="job_listings_card_info">
                          <h3 className="job_listings_card_title">
                            {job.title}
                          </h3>
                          <p className="job_listings_card_company">
                            {job.company}
                          </p>
                        </div>
                        <span className="job_listings_card_type">
                          {job.type}
                        </span>
                      </div>

                      <div className="job_listings_card_details">
                        <div className="job_listings_card_detail">
                          <MapPin size={16} />
                          <span>{job.location}</span>
                        </div>
                        {job.salary && (
                          <div className="job_listings_card_detail">
                            <DollarSign size={16} />
                            <span>{job.salary}</span>
                          </div>
                        )}
                        <div className="job_listings_card_detail">
                          <Clock size={16} />
                          <span>{job.posted}</span>
                        </div>
                      </div>

                      <p className="job_listings_card_desc">
                        {job.description.substring(0, 120)}...
                      </p>

                      <div className="job_listings_card_footer">
                        <span className="job_listings_card_applicants">
                          {job.applicants} applicants
                        </span>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleApplyClick(job.id);
                          }}
                          className="job_listings_apply_btn"
                        >
                          Apply Now
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Job Details Sidebar */}
                {selectedJob && (
                  <div className="job_listings_sidebar">
                    <div className="job_listings_sidebar_card">
                      {(() => {
                        const job = jobs.find((j) => j.id === selectedJob);
                        if (!job) return null;
                        return (
                          <>
                            <h3 className="job_listings_sidebar_title">
                              {job.title}
                            </h3>
                            <p className="job_listings_sidebar_company">
                              {job.company}
                            </p>

                            <div className="job_listings_sidebar_details">
                              <div className="job_listings_sidebar_detail">
                                <MapPin size={20} />
                                <span>{job.location}</span>
                              </div>
                              {job.salary && (
                                <div className="job_listings_sidebar_detail">
                                  <DollarSign size={20} />
                                  <span>{job.salary}</span>
                                </div>
                              )}
                              <div className="job_listings_sidebar_detail">
                                <Briefcase size={20} />
                                <span>{job.type}</span>
                              </div>
                              <div className="job_listings_sidebar_detail">
                                <Clock size={20} />
                                <span>Posted {job.posted}</span>
                              </div>
                            </div>

                            <div className="job_listings_sidebar_section">
                              <h4>Description</h4>
                              <p>{job.description}</p>
                            </div>

                            <div className="job_listings_sidebar_section">
                              <h4>Requirements</h4>
                              <ul className="job_listings_requirements">
                                {job.requirements.map((req, idx) => (
                                  <li key={idx}>
                                    <CheckCircle size={16} />
                                    {req}
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <button
                              onClick={() => handleApplyClick(job.id)}
                              className="job_listings_apply_now_btn"
                            >
                              Apply Now
                            </button>
                            <button className="job_listings_save_btn">
                              Save Job
                            </button>
                          </>
                        );
                      })()}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="job_listings_empty">
                <Briefcase className="job_listings_empty_icon" />
                <h3>No jobs found</h3>
                <p>Try adjusting your search or browse other categories</p>
                <button
                  onClick={() => navigate("/job-categories")}
                  className="job_listings_empty_btn"
                >
                  Browse All Categories
                </button>
              </div>
            )}
          </div>
        </section>

        {/* Application Form Modal */}
        {showApplicationForm && (
          <div className="job_listings_modal_overlay" onClick={handleCancel}>
            <div
              className="job_listings_modal"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={handleCancel}
                className="job_listings_modal_close"
              >
                <X size={24} />
              </button>

              {applicationSuccess ? (
                <div className="job_listings_success">
                  <div className="job_listings_success_icon">
                    <CheckCircle size={48} />
                  </div>
                  <h2>Application Submitted Successfully!</h2>
                  <p>We'll review your application and get back to you soon.</p>
                </div>
              ) : (
                <>
                  <h2 className="job_listings_modal_title">
                    Job Application Form
                  </h2>
                  <p className="job_listings_modal_subtitle">
                    Apply for: {jobs.find((j) => j.id === selectedJob)?.title}
                  </p>

                  <form onSubmit={handleSubmit} className="job_listings_form">
                    <div className="job_listings_form_group">
                      <label>
                        Full Name <span>*</span>
                      </label>
                      <input
                        type="text"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleInputChange}
                        className={formErrors.fullName ? "error" : ""}
                      />
                      {formErrors.fullName && (
                        <p className="job_listings_error">
                          {formErrors.fullName}
                        </p>
                      )}
                    </div>

                    <div className="job_listings_form_group">
                      <label>
                        Email <span>*</span>
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className={formErrors.email ? "error" : ""}
                      />
                      {formErrors.email && (
                        <p className="job_listings_error">{formErrors.email}</p>
                      )}
                    </div>

                    <div className="job_listings_form_group">
                      <label>
                        Phone Number <span>*</span>
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className={formErrors.phone ? "error" : ""}
                      />
                      {formErrors.phone && (
                        <p className="job_listings_error">{formErrors.phone}</p>
                      )}
                    </div>

                    <div className="job_listings_form_group">
                      <label>
                        Years of Experience <span>*</span>
                      </label>
                      <select
                        name="experience"
                        value={formData.experience}
                        onChange={handleInputChange}
                        className={formErrors.experience ? "error" : ""}
                      >
                        <option value="">Select experience level...</option>
                        <option value="0-1">0-1 years</option>
                        <option value="1-3">1-3 years</option>
                        <option value="3-5">3-5 years</option>
                        <option value="5-10">5-10 years</option>
                        <option value="10+">10+ years</option>
                      </select>
                      {formErrors.experience && (
                        <p className="job_listings_error">
                          {formErrors.experience}
                        </p>
                      )}
                    </div>

                    <div className="job_listings_form_group">
                      <label>
                        Relevant Skills <span>*</span>
                      </label>
                      <input
                        type="text"
                        name="skills"
                        value={formData.skills}
                        onChange={handleInputChange}
                        className={formErrors.skills ? "error" : ""}
                      />
                      {formErrors.skills && (
                        <p className="job_listings_error">
                          {formErrors.skills}
                        </p>
                      )}
                    </div>

                    <div className="job_listings_form_group">
                      <label>
                        Cover Message <span>*</span>
                      </label>
                      <textarea
                        name="coverMessage"
                        value={formData.coverMessage}
                        onChange={handleInputChange}
                        rows={4}
                        className={formErrors.coverMessage ? "error" : ""}
                      />
                      {formErrors.coverMessage && (
                        <p className="job_listings_error">
                          {formErrors.coverMessage}
                        </p>
                      )}
                    </div>

                    <div className="job_listings_form_group">
                      <label>
                        Upload CV / Resume <span>*</span>
                      </label>
                      <input
                        type="file"
                        accept=".pdf,.doc,.docx"
                        onChange={handleFileChange}
                        className={formErrors.resume ? "error" : ""}
                      />
                      {formData.resume && (
                        <p className="job_listings_file">
                          Selected: {formData.resume.name}
                        </p>
                      )}
                      {formErrors.resume && (
                        <p className="job_listings_error">
                          {formErrors.resume}
                        </p>
                      )}
                    </div>

                    <div className="job_listings_form_actions">
                      <button
                        type="button"
                        onClick={handleCancel}
                        className="job_listings_cancel_btn"
                      >
                        Cancel
                      </button>
                      <button type="submit" className="job_listings_submit_btn">
                        Submit Application
                      </button>
                    </div>
                  </form>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export { JobCategoryListings };
