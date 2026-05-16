import React from "react";
import { Link } from "react-router-dom";
import { Phone, ShieldAlert, Zap, ShieldCheck } from "lucide-react";
import "./FumigationHero.css";

const FumigationHero = () => {
  return (
    <section className="fumigation-hero-elite">
      <div className="hero-background">
        <img
          src="https://images.unsplash.com/photo-1628177142898-93e36e4e3a50?auto=format&fit=crop&q=80&w=2000"
          alt="Professional Fumigation"
          className="bg-image"
        />
        <div className="overlay-gradient"></div>
      </div>

      <div className="container">
        <div className="hero-content-wrap">
          <div className="status-badge animate-up">
            <ShieldCheck size={14} className="text-emerald" />
            <span>Certified Bio-Hazard Protocol</span>
          </div>

          <h1 className="animate-up delay-1">
            Institutional <span className="text-emerald">Fumigation</span> &
            Pest Elimination
          </h1>

          <p className="animate-up delay-2">
            Eradicating bio-threats with industrial-grade molecular solutions.
            Safe for residents, lethal for pests. Guaranteed environmental
            restoration.
          </p>

          <div className="hero-actions animate-up delay-3">
            <Link to="/services/fumigation/booking" className="btn-book-now">
              Book Service Now <Phone size={18} />
            </Link>
            <div className="trust-pills">
              <div className="pill">
                <ShieldAlert size={14} /> Eco-Toxic Certified
              </div>
              <div className="pill">
                <Zap size={14} /> Instant Response
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export { FumigationHero };
