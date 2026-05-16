import React from "react";
import "./CallToAction.css";
import { Link } from "react-router-dom";

const CallToAction = () => {
  return (
    <section className="cta-section">
      <div className="cta-container">
        <div className="cta-banner">
          <div className="cta-content">
            <h2 className="cta-title">
              Join the EliteHome <br /> Ecosystem Today
            </h2>
            <p className="cta-subtitle">
              Become part of a global community dedicated to excellence in home
              management and career development.
            </p>
            <div className="cta-actions">
              <Link to="/signup" className="cta-btn active">
                Get Started Now
              </Link>
              <Link to="/pages/contact" className="cta-btn">
                Contact Sales
              </Link>
            </div>
          </div>
          <div className="cta-visual">
            {/* Visual element or decorative icon */}
          </div>
        </div>
      </div>
    </section>
  );
};

export { CallToAction };
