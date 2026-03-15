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
          <div className="cta-btn">
            <Link to="/cleaning">Book Cleaning</Link>
          </div>
          <div className="cta-btn">
            <Link to="/fumigation"> Book Fumigation</Link>
          </div>

          
        </div>
      </section>
    </>
  );
};

export { ServiceCallToAction };
