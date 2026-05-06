import React from "react";
import { Link } from "react-router-dom";
import "./CallToAction.css"

const CallToAction = () => {
  return (
    <>
      <section className="cta-section">
        <div className="cta-container">
          {/* Text */}
          <header className="cta-header">
            <h2>Ready to Get Started?</h2>

            <p>
              Join EliteHome today and experience the convenience of our
              all-in-one platform
            </p>
          </header>

          {/* Buttons */}
          <div className="cta-buttons">
            <Link to="/services" className="cta-primary">
              Get Started
            </Link>

            <Link to="/marketplace" className="cta-secondary">
              Explore Marketplace
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export { CallToAction };
