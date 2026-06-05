import React from "react";
import "./ServicesPage.css";
import {
  Sparkles,
  Bug,
  ArrowRight,
  ShieldCheck,
  Clock,
  UserCheck,
  Leaf,
  MousePointerClick,
  CalendarCheck,
  CheckCircle2,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

const ServicesPage = () => {
  return (
    <main className="elite-services-page">
      <ServiceHero />
      <ServicesOverview />
      <ServiceProcess />
      <WhyChooseUs />
      <ServiceCallToAction />
    </main>
  );
};

/* --- SUB-COMPONENTS --- */

const ServiceHero = () => {
  return (
    <section className="services-hero">
      <div className="container">
        <div className="hero-content">
          <span className="badge">Professional Home Services</span>
          <h1>
            Premium <span className="accent">Home Care</span> Solutions
          </h1>
          <p>
            Professional cleaning and pest control services for your home and
            office. Safe, reliable, and trusted by hundreds of families.
          </p>
        </div>
      </div>
      <div className="scroll-indicator"></div>
    </section>
  );
};

const ServicesOverview = () => {
  return (
    <section className="services-overview">
      <div className="container">
        <header className="section-header">
          <h2>Our Main Services</h2>
          <p>Professional services for your home and workplace.</p>
        </header>

        <div className="services-grid">
          {/* Cleaning */}
          <article className="service-card cleaning">
            <div className="card-image">
              <img
                src="/serviesphoto/cleaningimage.jpg"
                alt="Cleaning Services"
              />
              <div className="overlay-icon">
                <Sparkles size={40} />
              </div>
            </div>
            <div className="card-body">
              <h3>Home & Office Cleaning</h3>
              <p>
                Professional cleaning for homes, offices, and commercial spaces.
                We use safe, eco-friendly products.
              </p>
              <ul className="service-list">
                <li>
                  <CheckCircle2 size={14} /> Complete Home Cleaning
                </li>
                <li>
                  <CheckCircle2 size={14} /> Office & Commercial Cleaning
                </li>
                <li>
                  <CheckCircle2 size={14} /> Deep Cleaning Service
                </li>
                <li>
                  <CheckCircle2 size={14} /> Special Surface Cleaning
                </li>
              </ul>
              <Link to="/services/cleaningPage" className="explore-btn">
                Book Cleaning <ArrowRight size={18} />
              </Link>
            </div>
          </article>

          {/* Fumigation */}
          <article className="service-card fumigation">
            <div className="card-image">
              <img
                src="/serviesphoto/fumigation.avif"
                alt="Fumigation Services"
              />
              <div className="overlay-icon">
                <Bug size={40} />
              </div>
            </div>
            <div className="card-body">
              <h3>Pest Control Services</h3>
              <p>
                Advanced pest control to protect your home from insects,
                termites, and other pests. Safe for kids and pets.
              </p>
              <ul className="service-list">
                <li>
                  <CheckCircle2 size={14} /> Complete Pest Removal
                </li>
                <li>
                  <CheckCircle2 size={14} /> Commercial Pest Control
                </li>
                <li>
                  <CheckCircle2 size={14} /> Termite Treatment
                </li>
                <li>
                  <CheckCircle2 size={14} /> Seasonal Pest Prevention
                </li>
              </ul>
              <Link
                to="/services/fumigationPage"
                className="explore-btn emerald"
              >
                Book Pest Control <ArrowRight size={18} />
              </Link>
            </div>
          </article>

          {/* Maid Services */}
          <article className="service-card maid">
            <div className="card-image">
              <img
                src="/imges/maid.avif"
                alt="Maid Services"
              />
              <div className="overlay-icon">
                <UserCheck size={40} />
              </div>
            </div>
            <div className="card-body">
              <h3>Maid & Helper Services</h3>
              <p>
                Verified and trained domestic helpers for your home. Full-time,
                part-time, or on-demand services available.
              </p>
              <ul className="service-list">
                <li>
                  <CheckCircle2 size={14} /> Full-Time Maid Service
                </li>
                <li>
                  <CheckCircle2 size={14} /> Cooking & Kitchen Help
                </li>
                <li>
                  <CheckCircle2 size={14} /> Elderly Care Support
                </li>
                <li>
                  <CheckCircle2 size={14} /> Monthly Hiring Available
                </li>
              </ul>
              <Link to="/services/maidbooking" className="explore-btn">
                Hire Helper <ArrowRight size={18} />
              </Link>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};

const ServiceProcess = () => {
  const steps = [
    {
      icon: <MousePointerClick />,
      title: "Choose Service",
      desc: "Select cleaning, pest control, or maid service.",
    },
    {
      icon: <CalendarCheck />,
      title: "Pick Date & Time",
      desc: "Choose a time that works for you.",
    },
    {
      icon: <ShieldCheck />,
      title: "We Send Expert",
      desc: "Our verified professional visits your home.",
    },
    {
      icon: <CheckCircle2 />,
      title: "Service Complete",
      desc: "We check quality to ensure you're happy.",
    },
  ];

  return (
    <section className="service-process">
      <div className="container">
        <header className="section-header center">
          <h2>How It Works</h2>
          <p>Simple 4-step process to get your service done.</p>
        </header>

        <div className="process-grid">
          {steps.map((step, i) => (
            <div key={i} className="process-card">
              <div className="step-count">{i + 1}</div>
              <div className="step-icon">{step.icon}</div>
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const WhyChooseUs = () => {
  const benefits = [
    {
      icon: <UserCheck />,
      title: "Verified Professionals",
      desc: "All our workers are background checked and properly trained.",
    },
    {
      icon: <Leaf />,
      title: "Safe & Eco-Friendly",
      desc: "We use non-toxic, safe products for your family and pets.",
    },
    {
      icon: <Clock />,
      title: "Quick Service",
      desc: "Fast response and minimal disruption to your daily routine.",
    },
  ];

  return (
    <section className="why-section">
      <div className="container">
        <div className="why-grid">
          <div className="why-intro">
            <h2>
              Why Choose <span className="accent">EliteHome?</span>
            </h2>
            <p>Trusted by hundreds of families for quality home services.</p>
          </div>
          <div className="benefits-list">
            {benefits.map((b, i) => (
              <div key={i} className="benefit-card">
                <div className="b-icon">{b.icon}</div>
                <div className="b-text">
                  <h3>{b.title}</h3>
                  <p>{b.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const ServiceCallToAction = () => {
  return (
    <section className="service-cta">
      <div className="container">
        <div className="cta-box">
          <h2>
            Ready to <span className="accent">Book</span> Your Service?
          </h2>
          <p>
            Schedule your first service with us today. Quick, easy, and
            reliable.
          </p>
          <div className="cta-actions">
            <Link to="/services/cleaningPage" className="cta-btn primary">
              Book Cleaning Service
            </Link>
            <Link to="/services/fumigationPage" className="cta-btn secondary">
              Book Pest Control
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export { ServicesPage };
