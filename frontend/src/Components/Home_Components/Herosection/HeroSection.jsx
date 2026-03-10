import React from "react";
import "./HeroSection.css";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const HeroSection = () => {
  return (
    <>
      <section className="hero-section">
     
          <div className="hero-grid">
            {/* LEFT CONTENT */}
            <div className="hero-content">
              <h1>
                Your All-in-One Platform for Cleaning, Jobs & Entrepreneurship
              </h1>

              <p>
                Connect with professional cleaning services, discover job
                opportunities, shop homemade products, and build your career
                with our comprehensive tools.
              </p>

              <div className="hero-buttons">
                <Link to="/cleaning" className="btn-primary">
                  Book Cleaning Service
                  <ArrowRight className="icon" />
                </Link>

                <Link to="/jobs" className="btn-secondary">
                  Find Jobs
                </Link>

                <Link to="/marketplace" className="btn-secondary">
                  Marketplace
                </Link>
              </div>
            </div>

            {/* RIGHT IMAGE */}
            <div className="hero-image">
              <img
                src="https://images.unsplash.com/photo-1581578949510-fa7315c4c350?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBjbGVhbmluZyUyMHNlcnZpY2UlMjBob21lfGVufDF8fHx8MTc3MjE5Njg1OHww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Professional cleaning service"
              />
            </div>
          </div>
      
      </section>
    </>
  );
};

export { HeroSection };
