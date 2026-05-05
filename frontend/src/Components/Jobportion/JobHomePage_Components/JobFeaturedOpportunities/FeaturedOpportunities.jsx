import React from "react";
import { ChevronRight, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import "./FeaturedOpportunities.css";
import { FeaturedJobCard } from "../../JobHomePage_Components/JobFeaturedOpportunities/FeaturedJobCard/FeaturedJobCard";

const FeaturedOpportunities = () => {
  const featuredJobs = [
    {
      id: 1,
      title: "Senior Residential Fleet Lead",
      company: "Sparkle Clean Services",
      logo: "https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=100&h=100&fit=crop",
      location: "Faisalabad, Punjab",
      salary: "PKR 55,000 - 70,000",
      type: "Full-time",
      experience: "Elite Level",
      rating: 4.9,
      reviews: 124,
      verified: true,
      urgent: true,
      skills: ["Molecular Cleaning", "Staff Mentorship", "Quality Auditing"],
      posted: "2h ago",
    },
    {
      id: 2,
      title: "Commercial Protocol Supervisor",
      company: "Elite Facility Management",
      logo: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=100&h=100&fit=crop",
      location: "Lahore, Punjab",
      salary: "PKR 65,000 - 85,000",
      type: "Full-time",
      experience: "Expert",
      rating: 4.7,
      reviews: 98,
      verified: true,
      urgent: false,
      skills: ["Ops Management", "Chemical Safety", "HSE Standards"],
      posted: "5h ago",
    },
    {
      id: 3,
      title: "Bespoke Estate Curator",
      company: "Fresh Home Artisans",
      logo: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=100&h=100&fit=crop",
      location: "Islamabad, Capital",
      salary: "PKR 1,500 - 2,500 / day",
      type: "Flexible",
      experience: "Senior",
      rating: 4.8,
      reviews: 76,
      verified: true,
      urgent: false,
      skills: ["Premium Care", "Inventory Control", "Customer Relations"],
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

          <Link to="/jobs/search" className="view-all-link">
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
