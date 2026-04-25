import React from "react";
import "./ServiceCallToAction.css";
import { Link } from "react-router-dom";

const ServiceCallToAction = () => {
  return (
    <>
      <section className="cta-section">
        <h2>Ready to Book a Service?</h2>

        <p>Get professional cleaning or fumigation services today.</p>

        <div className="cta-buttons">
          <Link to="/cleaningpage" className="cta-btn">
            Book Cleaning
          </Link>

          <Link to="/fumigationpage" className="cta-btn">
            Book Fumigation
          </Link>
        </div>
      </section>
    </>
  );
};

export { ServiceCallToAction };
