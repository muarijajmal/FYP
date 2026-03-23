import React from "react";
import { Link } from "react-router-dom";
import { Phone, Clock, Shield } from "lucide-react";
import "./FumigationCTA.css";

const FumigationCTA = () => {
  return (
    <>
      <section className="cta-section">
        <div className="cta-container">
          {/* Content */}
          <div className="cta-content">
            <h2 className="cta-title">
              Schedule Your Fumigation Service Today
            </h2>

            <p className="cta-description">
              Don't let pests take over your space. Our certified experts are
              ready to provide safe and effective fumigation services.
            </p>

            {/* Button */}
            <div className="cta-action">
              <Link to="/fumigation/booking" className="cta-btn">
                <Phone className="icon" />
                Book Now
              </Link>
            </div>

            {/* Features */}
            <div className="cta-features">
              <div className="cta-feature">
                <Clock className="icon" />
                <span>24/7 Support</span>
              </div>

              <div className="cta-feature">
                <Shield className="icon" />
                <span>Licensed & Insured</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export { FumigationCTA };
