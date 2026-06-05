import React from "react";
import "./Features.css";

const Features = () => {
  return (
    <section className="home-features">
      <div className="features-container">
        <h2 className="features-title">Why Choose EliteHome?</h2>
        <div className="features-grid">
          <div className="f-card">
            <h3 className="f-card-title">Professional Cleaning</h3>
            <p className="f-card-text">
              We use safe and effective methods to clean your home. Your
              family's health is our priority.
            </p>
          </div>
          <div className="f-card">
            <h3 className="f-card-title">Job Matching</h3>
            <p className="f-card-text">
              Find the right job or the right worker easily. Our system connects
              you with the best match.
            </p>
          </div>
          <div className="f-card">
            <h3 className="f-card-title">Homemade Products</h3>
            <p className="f-card-text">
              Shop quality homemade items like pickles, snacks, and crafts.
              Direct from local sellers to your door.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export { Features };
