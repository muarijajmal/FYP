import React, { useState } from "react";
import { Bookmark, Share2, Award } from "lucide-react";
import "./JobSidebar.css";
import { Link } from "react-router-dom";

const JobSidebar = () => {
  const [isSaved, setIsSaved] = useState(false);
  const job = {
    id: 1,
    title: "Senior Residential Cleaning Specialist",
    company: "Sparkle Clean Pro",
    logo: "https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=200&h=200&fit=crop",
    banner:
      "https://images.unsplash.com/photo-1604367159782-5ba0ba6ac604?w=1200&h=300&fit=crop",
    location: "New York, NY",
    salary: "$45,000 - $55,000",
    type: "Full-time",
    experience: "3-5 years",
    posted: "2 hours ago",
    applicants: 23,
    positions: 3,
    rating: 4.8,
    reviews: 234,
    verified: true,
    urgent: true,
    description: `We are seeking an experienced and dedicated Senior Residential Cleaning Specialist to join our growing team. 
    This role involves providing exceptional cleaning services to high-end residential clients while maintaining the highest 
    standards of quality and professionalism. You will work independently and as part of a team to ensure client satisfaction 
    and maintain our reputation for excellence.`,

    responsibilities: [
      "Perform comprehensive cleaning of residential properties including vacuuming, mopping, dusting, and sanitizing",
      "Handle specialized cleaning tasks such as window washing, carpet cleaning, and deep cleaning projects",
      "Operate and maintain cleaning equipment and supplies efficiently and safely",
      "Communicate professionally with clients to understand their specific needs and preferences",
      "Train and mentor junior cleaning staff members",
      "Conduct quality checks to ensure all work meets company standards",
      "Report any maintenance issues or concerns to the appropriate personnel",
      "Maintain accurate records of cleaning tasks completed and supplies used",
    ],

    requirements: [
      "Minimum 3-5 years of professional cleaning experience",
      "Strong knowledge of cleaning chemicals, proper usage, and safety procedures",
      "Excellent attention to detail and organizational skills",
      "Physical ability to lift up to 25 lbs and stand for extended periods",
      "Reliable transportation and valid driver's license",
      "Excellent communication and customer service skills",
      "Ability to work independently with minimal supervision",
      "Background check and drug screening required",
      "Flexible schedule including some weekends",
    ],

    benefits: [
      "Competitive salary with annual raises",
      "Health, dental, and vision insurance",
      "401(k) retirement plan with company match",
      "Paid time off and holidays",
      "Professional development and training opportunities",
      "Company-provided equipment and supplies",
      "Performance bonuses",
      "Employee referral program",
      "Flexible scheduling options",
      "Career advancement opportunities",
    ],

    workingHours: {
      schedule: "Monday - Friday, 8:00 AM - 5:00 PM",
      flexibility: "Some weekend and evening shifts available",
      overtime: "Occasional overtime opportunities with premium pay",
    },

    companyInfo: {
      name: "Sparkle Clean Pro",
      founded: "2010",
      employees: "250+",
      locations: "15 locations across NY, NJ, and CT",
      about: `Sparkle Clean Pro has been a trusted leader in residential and commercial cleaning services for over 13 years. 
      We pride ourselves on delivering exceptional service, employing skilled professionals, and maintaining the highest 
      standards of quality. Our commitment to our employees is reflected in our comprehensive benefits package, ongoing 
      training programs, and opportunities for career advancement.`,
      website: "www.sparklecleanpro.com",
      phone: "(555) 123-4567",
      email: "careers@sparklecleanpro.com",
    },
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: job.title,
        text: `Check out this job opportunity at ${job.company}`,
        url: window.location.href,
      });
    }
  };

  return (
    <>
      <aside className="job-sidebar">
        <div className="sidebar-sticky">
          {/* Apply Card */}
          <section className="apply-card">
            <header className="salary-box">
              <p className="salary">{job.salary}</p>
              <p className="salary-label">Annual Salary</p>
            </header>

            <Link to="/jobs/apply/:id" className="apply-btn">
              Apply Now
            </Link>

            <div className="action-buttons">
              <button
                onClick={() => setIsSaved(!isSaved)}
                className={`save-btn ${isSaved ? "saved" : ""}`}
              >
                <Bookmark className={`icon ${isSaved ? "filled" : ""}`} />
                {isSaved ? "Saved" : "Save"}
              </button>

              <button onClick={handleShare} className="share-btn">
                <Share2 className="icon" />
                Share
              </button>
            </div>

            <footer className="job-meta">
              <div className="meta-row">
                <span>Job Type</span>
                <strong>{job.type}</strong>
              </div>

              <div className="meta-row">
                <span>Experience</span>
                <strong>{job.experience}</strong>
              </div>

              <div className="meta-row">
                <span>Positions</span>
                <strong className="highlight">{job.positions} open</strong>
              </div>

              <div className="meta-row">
                <span>Applicants</span>
                <strong>{job.applicants}</strong>
              </div>
            </footer>
          </section>

          {/* Tips */}
          <section className="tips-card">
            <header className="tips-header">
              <Award className="icon blue" />
              <h3>Application Tips</h3>
            </header>

            <ul className="tips-list">
              <li>
                Tailor your resume to highlight relevant cleaning experience
              </li>
              <li>Emphasize attention to detail and reliability</li>
              <li>Include references from previous employers</li>
              <li>Be ready to discuss your availability</li>
            </ul>
          </section>
        </div>
      </aside>
    </>
  );
};

export { JobSidebar };
