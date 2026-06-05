import React from "react";
import { Link } from "react-router-dom";
import { Phone, ShieldAlert, Zap, ShieldCheck } from "lucide-react";
import "./FumigationHero.css";

const FumigationHero = () => {
  return (
    <section className="fumigation-hero-elite">
      <div className="hero-background">
        <img
          src="/imges/fumigation.avif"
          alt="Professional Pest Control"
          className="bg-image"
        />
        <div className="overlay-gradient"></div>
      </div>

      <div className="container">
        <div className="hero-content-wrap">
          <div className="status-badge animate-up">
            <ShieldCheck size={14} className="text-emerald" />
            <span>Safe & Certified Pest Control</span>
          </div>

          <h1 className="animate-up delay-1">
            Professional <span className="text-emerald">Pest Control</span> &
            Fumigation Services
          </h1>

          <p className="animate-up delay-2">
            Get rid of bugs, termites, and pests safely. Our treatments are safe
            for your family and pets, but deadly for pests. We guarantee
            results.
          </p>

          <div className="hero-actions animate-up delay-3">
            <Link to="/services/fumigation/booking" className="btn-book-now">
              Book Pest Control <Phone size={18} />
            </Link>
            <div className="trust-pills">
              <div className="pill">
                <ShieldAlert size={14} /> Safe for Families
              </div>
              <div className="pill">
                <Zap size={14} /> Quick Service
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export { FumigationHero };
