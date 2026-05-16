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
          <span className="badge">Institutional Care</span>
          <h1>
            Elite <span className="accent">Environmental</span> Solutions
          </h1>
          <p>
            Standardizing luxury household maintenance through
            professional-grade cleaning protocols and scientific fumigation
            systems for discerning residences.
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
          <h2>Our Core Specializations</h2>
          <p>Precision-engineered services for the modern estate.</p>
        </header>

        <div className="services-grid">
          {/* Cleaning */}
          <article className="service-card cleaning">
            <div className="card-image">
              <img
                src="https://images.unsplash.com/photo-1581578731548-c64695cc6958?auto=format&fit=crop&q=80&w=800"
                alt="Cleaning Services"
              />
              <div className="overlay-icon">
                <Sparkles size={40} />
              </div>
            </div>
            <div className="card-body">
              <h3>Bespoke Cleaning</h3>
              <p>
                Professional environmental remediation for homes, offices, and
                high-traffic commercial spaces using pH-balanced, eco-certified
                agents.
              </p>
              <ul className="service-list">
                <li>
                  <CheckCircle2 size={14} /> White-Glove Residential Care
                </li>
                <li>
                  <CheckCircle2 size={14} /> Corporate Sanitation Protocols
                </li>
                <li>
                  <CheckCircle2 size={14} /> Deep-Tissue Estate Refresh
                </li>
                <li>
                  <CheckCircle2 size={14} /> Specialized Surface Restoration
                </li>
              </ul>
              <Link to="/services/cleaningPage" className="explore-btn">
                Initialize Cleaning <ArrowRight size={18} />
              </Link>
            </div>
          </article>

          {/* Fumigation */}
          <article className="service-card fumigation">
            <div className="card-image">
              <img
                src="https://images.unsplash.com/photo-1624968840284-3ee8b8c445d1?auto=format&fit=crop&q=80&w=800"
                alt="Fumigation Services"
              />
              <div className="overlay-icon">
                <Bug size={40} />
              </div>
            </div>
            <div className="card-body">
              <h3>Scientific Fumigation</h3>
              <p>
                Advanced bio-security measures to insulate your property from
                persistent infestations and microscopic contaminants.
              </p>
              <ul className="service-list">
                <li>
                  <CheckCircle2 size={14} /> Structural Pest Eradication
                </li>
                <li>
                  <CheckCircle2 size={14} /> Bio-Safe Commercial Fogging
                </li>
                <li>
                  <CheckCircle2 size={14} /> Subterranean Termite Shields
                </li>
                <li>
                  <CheckCircle2 size={14} /> Seasonal Infestation Prevention
                </li>
              </ul>
              <Link to="/services/fumigationPage" className="explore-btn emerald">
                Initialize Fumigation <ArrowRight size={18} />
              </Link>
            </div>
          </article>
          <article className="service-card maid">
            <div className="card-image">
              <img
                src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=800"
                alt="Maid Services"
              />
              <div className="overlay-icon">
                <UserCheck size={40} />
              </div>
            </div>
            <div className="card-body">
              <h3>Institutional Maid Care</h3>
              <p>
                Vetted domestic professionals for sustained household
                maintenance, culinary support, and specialized family care
                protocols.
              </p>
              <ul className="service-list">
                <li>
                  <CheckCircle2 size={14} /> Full-Time Residency Protocols
                </li>
                <li>
                  <CheckCircle2 size={14} /> Culinary Hygiene Experts
                </li>
                <li>
                  <CheckCircle2 size={14} /> Elderly & Monitoring Care
                </li>
                <li>
                  <CheckCircle2 size={14} /> Monthly Tenure Engagements
                </li>
              </ul>
              <Link to="/services/maidbooking" className="explore-btn">
                Hire Personnel <ArrowRight size={18} />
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
      title: "Protocol Selection",
      desc: "Choose between standardized cleaning or targeted fumigation tiers.",
    },
    {
      icon: <CalendarCheck />,
      title: "Schedule Sync",
      desc: "Align our expert team with your institutional or residential calendar.",
    },
    {
      icon: <ShieldCheck />,
      title: "Expert Deployment",
      desc: "Our certified technicians execute the authorized service blueprint.",
    },
    {
      icon: <CheckCircle2 />,
      title: "Quality Audit",
      desc: "Comprehensive post-service verification to ensure elite standards.",
    },
  ];

  return (
    <section className="service-process">
      <div className="container">
        <header className="section-header center">
          <h2>Operational Standard</h2>
          <p>The 4-step blueprint to institutional excellence.</p>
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
      title: "Certified Personnel",
      desc: "All staff undergo rigorous background screening and proprietary training.",
    },
    {
      icon: <Leaf />,
      title: "Eco-Safe Bio-Security",
      desc: "We exclusively utilize non-toxic, hospital-grade sanitation products.",
    },
    {
      icon: <Clock />,
      title: "Rapid Response Sync",
      desc: "Optimized logistics for minimal disruption to your daily operations.",
    },
  ];

  return (
    <section className="why-section">
      <div className="container">
        <div className="why-grid">
          <div className="why-intro">
            <h2>
              The Elite <span className="accent">Advantage</span>
            </h2>
            <p>
              Why distinguished clients unify their service needs through our
              platform.
            </p>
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
            Ready to <span className="accent">Synchronize</span> Your Space?
          </h2>
          <p>
            Initialize your first service protocol with our expert
            administration today.
          </p>
          <div className="cta-actions">
            <Link to="/services/cleaningPage" className="cta-btn primary">
              Schedule Cleaning Session
            </Link>
            <Link to="/services/fumigationPage" className="cta-btn secondary">
              Protocol: Fumigation
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export { ServicesPage };
