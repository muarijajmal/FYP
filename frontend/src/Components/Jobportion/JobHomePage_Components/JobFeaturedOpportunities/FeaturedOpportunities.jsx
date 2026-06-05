import React from "react";
import { ChevronRight, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import "./FeaturedOpportunities.css";
import { FeaturedJobCard } from "../JobFeaturedOpportunities/FeaturedJobCard/FeaturedJobCard";

const FeaturedOpportunities = () => {
  const featuredJobs = [
    {
      id: 1,
      title: "House Cleaning Supervisor",
      company: "Sparkle Clean Services",
      logo: "/imges/f1.avif",
      location: "Four Season, Samanadari Road",
      salary: "PKR 55,000 - 70,000",
      type: "Full-time",
      experience: "Experienced",
      rating: 4.9,
      reviews: 124,
      verified: true,
      urgent: true,
      skills: ["Professional Cleaning", "Team Training", "Quality Checking"],
      posted: "2 hours ago",
    },
    {
      id: 2,
      title: "Cleaning Services Supervisor",
      company: "Elite Facility Management",
      logo: "/imges/f2.avif",
      location: "Samamdari Road , Allied Housing",
      salary: "PKR 65,000 - 85,000",
      type: "Full-time",
      experience: "Expert",
      rating: 4.7,
      reviews: 98,
      verified: true,
      urgent: false,
      skills: ["Team Management", "Safety Standards", "Chemical Safety"],
      posted: "5 hours ago",
    },
    {
      id: 3,
      title: "Home Care Specialist",
      company: "Fresh Home Artisans",
      logo: "/imges/f3.avif",
      location: "Samamdari Road , Canel View",
      salary: "PKR 1,500 - 2,500 per day",
      type: "Flexible",
      experience: "Senior",
      rating: 4.8,
      reviews: 76,
      verified: true,
      urgent: false,
      skills: ["Home Care", "Inventory Management", "Customer Service"],
      posted: "Today",
    },
  ];

  return (
    <section className="featured-opportunities">
      <div className="section-container">
        <header className="section-head">
          <div className="head-text">
            <div className="badge">
              <Sparkles size={14} />
              <span>Prime Selection</span>
            </div>
            <h2>Hand-Pick Opportunities</h2>
            <p>Curated positions from certified EliteHome partners.</p>
          </div>

          <Link to="/jobs/jobs/search" className="view-all-link">
            Explore All Openings <ChevronRight size={18} />
          </Link>
        </header>

        <div className="featured-grid">
          {featuredJobs.map((job) => (
            <FeaturedJobCard key={job.id} job={job} />
          ))}
        </div>
      </div>
    </section>
  );
};

export { FeaturedOpportunities };
