import React from "react";
import { Sparkles, Bug, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import "./ServicesOverview.css";

const ServicesOverview = () => {
  return (
    <>
      <section className="services-overview">
        <div className="container">
          <header className="section-header">
            <h2>Services We Offer</h2>
            <p>Choose the service you need</p>
          </header>

          <div className="services-grid">
            {/* Cleaning */}

            <article className="service-card">
              <div className="service-icon cleaning">
                <Sparkles size={80} />
              </div>

              <div className="service-content">
                <h2>Cleaning Services</h2>

                <p>
                  Professional cleaning solutions for homes, offices and
                  commercial spaces using eco-friendly products.
                </p>

                <ul className="service-list">
                  <li>Residential Cleaning</li>
                  <li>Commercial Cleaning</li>
                  <li>Deep Cleaning Services</li>
                  <li>Specialized Cleaning</li>
                </ul>

                <Link to="/cleaningPage" className="service-btn">
                  Explore Cleaning Services
                  <ArrowRight size={18} />
                </Link>
              </div>
            </article>

            {/* FUMIGATION */}
            <article className="service-card">
              <div className="service-icon fumigation">
                <Bug size={80} />
              </div>

              <div className="service-content">
                <h2>Fumigation Services</h2>

                <p>
                  Professional pest control services to protect your property
                  from termites, insects and other infestations.
                </p>

                <ul className="service-list">
                  <li>Residential Pest Control</li>
                  <li>Commercial Fumigation</li>
                  <li>Termite Treatment</li>
                  <li>Specialized Pest Solutions</li>
                </ul>

                <Link to="/fumigationPage" className="service-btn green">
                  Explore Fumigation Services
                  <ArrowRight size={18} />
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>
    </>
  );
};

export { ServicesOverview };
