import React from "react";
import { ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import "./FeaturedOpportunities.css";
import { FeaturedJobCard } from "./FeaturedJobCard/FeaturedJobCard";
const FeaturedOpportunities = () => {
  const featuredJobs = [
    {
      id: 1,
      title: "Senior Residential Cleaning Specialist",
      company: "Sparkle Clean Services",
      logo: "https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=100&h=100&fit=crop",
      location: "Faisalabad, Punjab",
      salary: "PKR 55,000 - 70,000 / month",
      type: "Full-time",
      experience: "3-5 years",
      rating: 4.8,
      reviews: 124,
      verified: true,
      urgent: true,
      skills: ["Deep Cleaning", "Home Sanitization", "Equipment Handling"],
      posted: "2 hours ago",
    },
    {
      id: 2,
      title: "Commercial Cleaning Supervisor",
      company: "Elite Facility Management",
      logo: "https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=100&h=100&fit=crop",
      location: "Lahore, Punjab",
      salary: "PKR 65,000 - 85,000 / month",
      type: "Full-time",
      experience: "5+ years",
      rating: 4.7,
      reviews: 98,
      verified: true,
      urgent: false,
      skills: ["Team Supervision", "Quality Control", "Safety Procedures"],
      posted: "5 hours ago",
    },
    {
      id: 3,
      title: "Part-Time House Cleaner",
      company: "Fresh Home Cleaning",
      logo: "https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=100&h=100&fit=crop",
      location: "Faisalabad, Punjab",
      salary: "PKR 1,200 - 1,800 / day",
      type: "Part-time",
      experience: "1-3 years",
      rating: 4.6,
      reviews: 76,
      verified: true,
      urgent: false,
      skills: ["House Cleaning", "Time Management", "Customer Service"],
      posted: "1 day ago",
    },
  ];

  return (
    <>
      <section className="featured-jobs">
        <div className="featured-container">
          <div className="featured-header">
            <div>
              <h2>Featured Opportunities</h2>
              <p>Hand-picked positions from top-rated employers</p>
            </div>

            <Link to="/jobs/search" className="view-all">
              View All <ChevronRight size={16} />
            </Link>
          </div>

          <div className="featured-grid">
            {featuredJobs.map((job) => (
              <FeaturedJobCard key={job.id} job={job} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export { FeaturedOpportunities };
