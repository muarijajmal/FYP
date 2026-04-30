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
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import "./JobCategoryListings.css";
import axios from "axios";
import { backend_Url } from "../../../../Config";

// Zod validation schema for job application
const applicationSchema = z.object({
  fullName: z
    .string()
    .min(2, "Full name must be at least 2 characters")
    .max(50, "Full name is too long"),
  email: z.string().email("Please enter a valid email address"),
  phone: z
    .string()
    .regex(
      /^\+?[\d\s()-]{10,}$/,
      "Please enter a valid phone number (minimum 10 digits)",
    ),
  experience: z.string().min(1, "Please select your experience level"),
  skills: z
    .string()
    .min(3, "Please list your relevant skills")
    .max(500, "Skills list is too long"),
  coverMessage: z
    .string()
    .min(20, "Cover message must be at least 20 characters")
    .max(1000, "Cover message is too long"),
  employeecode: z
    .string()
    .max(4, "employee code must be 4 number")
    .min(4, "employee code must be 4 number"),

  resume: z
    .any()
    .refine((file) => file && file instanceof File, {
      message: "Please upload your resume",
    })
    .refine(
      (file) => {
        if (!file) return true;
        const allowedTypes = [
          "application/pdf",
          "application/msword",
          "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        ];
        return allowedTypes.includes(file.type);
      },
      {
        message: "Only PDF, DOC, or DOCX files are allowed",
      },
    )
    .refine(
      (file) => {
        if (!file) return true;
        const maxSize = 5 * 1024 * 1024; // 5MB
        return file.size <= maxSize;
      },
      {
        message: "File size must be less than 5MB",
      },
    )
    .optional(),
});

const JobCategoryListings = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const categoryId = searchParams.get("category") || "all";

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedJob, setSelectedJob] = useState(null);
  const [showApplicationForm, setShowApplicationForm] = useState(false);
  const [applicationSuccess, setApplicationSuccess] = useState(false);
  const [sortBy, setSortBy] = useState("Most Recent");

  const {
    register,
    handleSubmit,
    watch,
    reset,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(applicationSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      experience: "",
      skills: "",
      coverMessage: "",
      employeecode: "",
      resume: null,
    },
    mode: "onChange",
  });

  const selectedResume = watch("resume");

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

  // Sort jobs based on selected option
  const getSortedJobs = (jobsToSort) => {
    switch (sortBy) {
      case "Highest Salary":
        return [...jobsToSort].sort((a, b) => {
          const getMaxSalary = (salaryStr) => {
            const matches = salaryStr.match(/\d{2,3},?\d*/g);
            if (!matches) return 0;
            const numbers = matches.map((m) => parseInt(m.replace(/,/g, "")));
            return Math.max(...numbers);
          };
          return getMaxSalary(b.salary) - getMaxSalary(a.salary);
        });
      case "Most Recent":
        const priority = { today: 1, yesterday: 2, days: 3, week: 4 };
        return [...jobsToSort].sort((a, b) => {
          const getPriority = (posted) => {
            if (posted.includes("day")) return 2;
            if (posted.includes("week")) return 3;
            return 4;
          };
          return getPriority(a.posted) - getPriority(b.posted);
        });
      default:
        return jobsToSort;
    }
  };

  const filteredJobs = getSortedJobs(
    jobs.filter((job) => {
      const matchesCategory =
        categoryId === "all" || job.category === categoryId;
      const matchesSearch =
        job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        job.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
        job.location.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    }),
  );

  const handleJobClick = (jobId) => {
    setSelectedJob(jobId);
  };

  const handleApplyClick = (jobId) => {
    setSelectedJob(jobId);
    setShowApplicationForm(true);
    setApplicationSuccess(false);
    reset();
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0] || null;
    setValue("resume", file, { shouldValidate: true });
  };

  // In JobCategoryListings.jsx
  const onSubmit = async (data) => {
    try {
      const applicationData = {
        jobId: selectedJobData.id,
        jobTitle: selectedJobData.title,
        jobCategory: selectedJobData.category,
        fullName: data.fullName,
        email: data.email,
        phone: data.phone,
        experience: data.experience,
        skills: data.skills,
        coverMessage: data.coverMessage,
        employeecode: data.employeecode,
      };

      console.log("Submitting:", applicationData);

      const response = await axios.post(
        `${backend_Url}/api/jobapplication/submit`,
        applicationData,
      );

      if (response.data.success) {
        setApplicationSuccess(true);
        setTimeout(() => {
          setShowApplicationForm(false);
          reset();
          setApplicationSuccess(false);
        }, 2000);
      }
    } catch (error) {
      console.error("Error:", error);
      alert(error.response?.data?.message || "Application failed!");
    }
  };
  const handleCancel = () => {
    setShowApplicationForm(false);
    reset();
    setApplicationSuccess(false);
  };

  const currentCategoryName = categoryNames[categoryId] || "All Jobs";
  const selectedJobData = jobs.find((j) => j.id === selectedJob);

  return (
    <>
      <div className="job_listings">
        {/* Header */}
        <section className="job_listings_header">
          <div className="job_listings_header_container">
            <button
              onClick={() => navigate("/jobcategories")}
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
              <select
                className="job_listings_sort_select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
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
                {selectedJob && selectedJobData && (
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
                          <MapPin size={20} />
                          <span>{selectedJobData.location}</span>
                        </div>
                        {selectedJobData.salary && (
                          <div className="job_listings_sidebar_detail">
                            <DollarSign size={20} />
                            <span>{selectedJobData.salary}</span>
                          </div>
                        )}
                        <div className="job_listings_sidebar_detail">
                          <Briefcase size={20} />
                          <span>{selectedJobData.type}</span>
                        </div>
                        <div className="job_listings_sidebar_detail">
                          <Clock size={20} />
                          <span>Posted {selectedJobData.posted}</span>
                        </div>
                      </div>

                      <div className="job_listings_sidebar_section">
                        <h4>Description</h4>
                        <p>{selectedJobData.description}</p>
                      </div>

                      <div className="job_listings_sidebar_section">
                        <h4>Requirements</h4>
                        <ul className="job_listings_requirements">
                          {selectedJobData.requirements.map((req, idx) => (
                            <li key={idx}>
                              <CheckCircle size={16} />
                              {req}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <button
                        onClick={() => handleApplyClick(selectedJobData.id)}
                        className="job_listings_apply_now_btn"
                      >
                        Apply Now
                      </button>
                      <button className="job_listings_save_btn">
                        Save Job
                      </button>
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
                  onClick={() => navigate("/jobcategories")}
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
                    Apply for: {selectedJobData?.title}
                  </p>

                  <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="job_listings_form"
                  >
                    <div className="job_listings_form_group">
                      <label>
                        Full Name <span>*</span>
                      </label>
                      <input
                        type="text"
                        {...register("fullName")}
                        className={errors.fullName ? "error" : ""}
                      />
                      {errors.fullName && (
                        <p className="job_listings_error">
                          {errors.fullName.message}
                        </p>
                      )}
                    </div>

                    <div className="job_listings_form_group">
                      <label>
                        Email <span>*</span>
                      </label>
                      <input
                        type="email"
                        {...register("email")}
                        className={errors.email ? "error" : ""}
                      />
                      {errors.email && (
                        <p className="job_listings_error">
                          {errors.email.message}
                        </p>
                      )}
                    </div>

                    <div className="job_listings_form_group">
                      <label>
                        Phone Number <span>*</span>
                      </label>
                      <input
                        type="tel"
                        {...register("phone")}
                        className={errors.phone ? "error" : ""}
                      />
                      {errors.phone && (
                        <p className="job_listings_error">
                          {errors.phone.message}
                        </p>
                      )}
                    </div>

                    <div className="job_listings_form_group">
                      <label>
                        Years of Experience <span>*</span>
                      </label>
                      <select
                        {...register("experience")}
                        className={errors.experience ? "error" : ""}
                      >
                        <option value="">Select experience level...</option>
                        <option value="0-1">0-1 years</option>
                        <option value="1-3">1-3 years</option>
                        <option value="3-5">3-5 years</option>
                        <option value="5-10">5-10 years</option>
                        <option value="10+">10+ years</option>
                      </select>
                      {errors.experience && (
                        <p className="job_listings_error">
                          {errors.experience.message}
                        </p>
                      )}
                    </div>

                    <div className="job_listings_form_group">
                      <label>
                        Relevant Skills <span>*</span>
                      </label>
                      <input
                        type="text"
                        {...register("skills")}
                        className={errors.skills ? "error" : ""}
                      />
                      {errors.skills && (
                        <p className="job_listings_error">
                          {errors.skills.message}
                        </p>
                      )}
                    </div>

                    <div className="job_listings_form_group">
                      <label>
                        Cover Message <span>*</span>
                      </label>
                      <textarea
                        {...register("coverMessage")}
                        rows={4}
                        className={errors.coverMessage ? "error" : ""}
                      />
                      {errors.coverMessage && (
                        <p className="job_listings_error">
                          {errors.coverMessage.message}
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
                        className={errors.resume ? "error" : ""}
                      />
                      {selectedResume && selectedResume.name && (
                        <p className="job_listings_file">
                          Selected: {selectedResume.name}
                        </p>
                      )}
                      {errors.resume && (
                        <p className="job_listings_error">
                          {errors.resume.message}
                        </p>
                      )}
                    </div>

                    <div className="job_listings_form_group">
                      <label>
                        Empolyee Code<span>*</span>
                      </label>
                      <input
                        type="text"
                        {...register("employeecode")}
                        className={errors.employeecode ? "error" : ""}
                      />
                      {errors.employeecode && (
                        <p className="job_listings_error">
                          {errors.employeecode.message}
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
