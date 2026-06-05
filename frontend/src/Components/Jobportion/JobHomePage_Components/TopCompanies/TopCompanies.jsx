import React from "react";
import "./TopCompanies.css";
import { Briefcase, Star, ChevronRight, Verified } from "lucide-react";

const TopCompanies = () => {
  const topAgencies = [
    {
      name: "Sparkle Clean Pro",
      jobs: 45,
      rating: 4.9,
      logo: "https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=100&h=100&fit=crop",
      specialty: "Home Cleaning",
    },
    {
      name: "Elite Clean Services",
      jobs: 38,
      rating: 4.8,
      logo: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=100&h=100&fit=crop",
      specialty: "Office Cleaning",
    },
    {
      name: "Fresh Start Cleaning",
      jobs: 32,
      rating: 4.7,
      logo: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=100&h=100&fit=crop",
      specialty: "Deep Cleaning",
    },
    {
      name: "Pro Clean Solutions",
      jobs: 28,
      rating: 4.8,
      logo: "https://images.unsplash.com/photo-1554469384-e58fac16e23a?w=100&h=100&fit=crop",
      specialty: "Hotel Cleaning",
    },
  ];

  return (
    <section className="top-companies-section">
      <div className="section-container">
        <header className="section-head">
          <div className="title-area">
            <h2>Top Hiring Companies</h2>
            <p>
              Work with the best and most trusted service providers in your
              area.
            </p>
          </div>
        </header>

        <div className="agencies-grid">
          {topAgencies.map((agency, index) => (
            <div key={index} className="agency-card">
              <div className="card-bg-glow" />
              <div className="agency-logo-wrap">
                <img src={agency.logo} alt={agency.name} />
                <div className="verify-badge">
                  <Verified size={14} />
                </div>
              </div>
              <div className="agency-details">
                <h3 className="agency-name">{agency.name}</h3>
                <span className="specialty">{agency.specialty}</span>
                <div className="agency-stats">
                  <div className="stat">
                    <Briefcase size={14} />
                    <span>{agency.jobs} Jobs Available</span>
                  </div>
                  <div className="stat rating">
                    <Star size={14} fill="#f59e0b" />
                    <span>{agency.rating}</span>
                  </div>
                </div>
              </div>
              <button className="view-jobs-btn">
                <span>View Jobs</span>
                <ChevronRight size={16} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export { TopCompanies };
