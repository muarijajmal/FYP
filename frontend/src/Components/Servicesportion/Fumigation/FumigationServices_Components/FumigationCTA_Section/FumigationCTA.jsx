import React from "react";
import { Link } from "react-router-dom";
import { Zap, Phone, ShieldCheck } from "lucide-react";
import "./FumigationCTA.css";

const FumigationCTA = () => {
  return (
    <section className="fumigation-cta-section">
      <div className="container">
        <div className="cta-wrapper animate-up">
          <div className="cta-content">
            <div className="badge">
              <ShieldCheck size={14} /> Same Day Service Available
            </div>
            <h2>
              Protect Your <span className="text-emerald">Home</span> Today
            </h2>
            <p>
              Get rid of pests fast with our safe and certified treatments. We
              guarantee results for a pest-free home.
            </p>
            <div className="cta-buttons">
              <Link to="/services/fumigation/booking" className="btn-primary">
                Book Service Now <Zap size={18} />
              </Link>
              <a href="tel:+92000000000" className="btn-outline">
                <Phone size={18} /> Call for Emergency
              </a>
            </div>
          </div>
          <div className="cta-visual">
            <div className="pulsing-radar">
              <div className="ring"></div>
              <div className="ring delay-1"></div>
              <div className="ring delay-2"></div>
              <ShieldCheck size={40} className="radar-icon" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export { FumigationCTA };
