import React from "react";
import { Link } from "react-router-dom";
import { Phone, Clock, Shield, CheckCircle, ArrowRight } from "lucide-react";
import "./FumigationCTA.css";

const FumigationCTA = () => {
  return (
    <>
      <section className="cta-section">
        <div className="cta-container">
          {/* Content */}
          <div className="cta-content">
            <div className="cta-badge">
              <Shield size={16} />
              <span>Trusted by 10,000+ Customers</span>
            </div>

            <h2 className="cta-title">
              Schedule Your Fumigation Service Today
            </h2>

            <p className="cta-description">
              Don't let pests take over your space. Our certified experts are
              ready to provide safe and effective fumigation services.
            </p>

            {/* Button */}
            <div className="cta-action">
              <Link to="/fumigation/booking" className="cta-btn-secondary" >
                <Phone size={18} />
                Book Now
                <ArrowRight size={18} />
              </Link>
              <Link to="/contact" className="cta-btn-secondary">
                Contact Us
              </Link>
            </div>

            {/* Features */}
            <div className="cta-features">
              <div className="cta-feature">
                <Clock className="feature-icon" />
                <div className="feature-text">
                  <strong>24/7 Support</strong>
                  <span>Emergency service available</span>
                </div>
              </div>

              <div className="cta-feature">
                <Shield className="feature-icon" />
                <div className="feature-text">
                  <strong>Licensed & Insured</strong>
                  <span>Certified professionals</span>
                </div>
              </div>

              <div className="cta-feature">
                <CheckCircle />
                <div className="feature-text">
                  <strong>100% Guaranteed</strong>
                  <span>Satisfaction or money back</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export { FumigationCTA };
