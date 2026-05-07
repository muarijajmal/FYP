import React from "react";
import "./Features.css";

const Features = () => {
  return (
    <section className="home-features">
      <div className="features-container">
        <h2 className="features-title">Global Elite Protocols</h2>
        <div className="features-grid">
          <div className="f-card">
            <h3 className="f-card-title">Precision Cleaning</h3>
            <p className="f-card-text">
              Advanced molecular cleaning techniques for high-end surfaces and
              materials.
            </p>
          </div>
          <div className="f-card">
            <h3 className="f-card-title">Direct Placement</h3>
            <p className="f-card-text">
              AI-driven matching for domestic staff and distinguished private
              households.
            </p>
          </div>
          <div className="f-card">
            <h3 className="f-card-title">Artisanal Market</h3>
            <p className="f-card-text">
              A dedicated space for handmade, quality-assured household
              essentials.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export { Features };
