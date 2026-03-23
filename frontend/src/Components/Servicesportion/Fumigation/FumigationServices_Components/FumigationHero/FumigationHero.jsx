import React from "react";
import { Link } from "react-router-dom";
import { Phone } from "lucide-react";
import "./FumigationHero.css";

const FumigationHero = () => {
  return (
    <>
      <section className="fumigation-hero">
        <div className="container">
          <div className="hero-content">
            <header>
              <h1 className="hero-title">Professional Fumigation Services</h1>
            </header>

            <p className="hero-description">
              Protect your home and business with our expert pest control
              solutions. Safe, effective, and eco-friendly treatments by
              certified professionals.
            </p>

            <Link to="/fumigation/booking" className="hero-btn">
              <Phone className="icon" />
              Book Service Now
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export { FumigationHero };
