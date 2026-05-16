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
              <ShieldCheck size={14} /> Immediate Deployment Available
            </div>
            <h2>
              Secure Your <span className="text-emerald">Perimeter</span> Today
            </h2>
            <p>
              Initiate the molecular eradication protocol and restore your
              environment to optimal biosecurity levels. Certified, safe, and
              absolute.
            </p>
            <div className="cta-buttons">
              <Link to="/services/fumigation/booking" className="btn-primary">
                Book Execution Now <Zap size={18} />
              </Link>
              <a href="tel:+92000000000" className="btn-outline">
                <Phone size={18} /> Emergency Protocol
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
