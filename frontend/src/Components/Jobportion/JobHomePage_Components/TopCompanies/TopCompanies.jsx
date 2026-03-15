import React from "react";
import "./TopCompanies.css";
import { Briefcase, Star } from "lucide-react";
const TopCompanies = () => {
  const topAgencies = [
    {
      name: "Sparkle Clean Pro",
      jobs: 45,
      rating: 4.9,
      logo: "https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=80&h=80&fit=crop",
    },
    {
      name: "Elite Clean Services",
      jobs: 38,
      rating: 4.8,
      logo: "https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=80&h=80&fit=crop",
    },
    {
      name: "Fresh Start Cleaning",
      jobs: 32,
      rating: 4.7,
      logo: "https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=80&h=80&fit=crop",
    },
    {
      name: "Pro Clean Solutions",
      jobs: 28,
      rating: 4.8,
      logo: "https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=80&h=80&fit=crop",
    },
  ];
  return (
    <>
      <section className="top-agencies-section">
        <h2>Top Hiring Agencies</h2>
        <div className="agencies-grid">
          {topAgencies.map((agency, index) => (
            <div key={index} className="agency-card">
              <img
                src={agency.logo}
                alt={agency.name}
                className="agency-logo"
              />
              <h3 className="agency-name">{agency.name}</h3>
              <div className="agency-info">
                <div className="jobs">
                  <Briefcase size={16} color="blue" /> {agency.jobs} jobs
                </div>
                <div className="rating">
                  <Star size={16} color="yellow" fill="yellow" /> {agency.rating}
                </div>
              </div>
              <button className="view-jobs-btn">View Jobs</button>
            </div>
          ))}
        </div>
      </section>
    </>
  );
};

export { TopCompanies };
