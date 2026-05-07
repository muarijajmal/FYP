import React from "react";
import "./States.css";

const States = () => {
  return (
    <section className="stats-section">
      <div className="stats-container">
        <div className="stats-grid">
          <div className="stat-box">
            <div className="stat-value">50k+</div>
            <div className="stat-label">Verified Pros</div>
          </div>
          <div className="stat-box">
            <div className="stat-value">120k+</div>
            <div className="stat-label">Happy Homes</div>
          </div>
          <div className="stat-box">
            <div className="stat-value">15k+</div>
            <div className="stat-label">Market Orders</div>
          </div>
          <div className="stat-box">
            <div className="stat-value">98%</div>
            <div className="stat-label">Satisfaction</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export { States };
