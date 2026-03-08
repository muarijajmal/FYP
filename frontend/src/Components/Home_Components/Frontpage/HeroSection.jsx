import React from "react";
import "./HeroSection.css";
import { Link } from "react-router-dom";

const HeroSection = () => {
  return (
    <>
      <header className="hero-container">
        <div className="hero-content">
          <div className="txt">
            <h1>Welcome !</h1>
            <h2>
              Your All-in-One Platform for Cleaning, Jobs & Entrepreneurship
            </h2>
            <p>
              Connect with professional cleaning services, discover job
              opportunities, shop homemade products, and build your career.
            </p>
          </div>

          <div className="hero-buttons">
            <Link to="/cleaning" className="btn btn-primary">
              Book Cleaning
            </Link>
            <Link to="/jobs" className="btn btn-secondary">
              Find Jobs
            </Link>
            <Link to="/marketplace" className="btn btn-secondary">
              MarketPlace
            </Link>
          </div>
        </div>

        <figure className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1581578949510-fa7315c4c350"
            alt="Professional Cleaning Service"
          />
        </figure>
      </header>
    </>
  );
};

export { HeroSection };
