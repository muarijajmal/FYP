import React from "react";
import "./About.css";
import {
  Sparkles,
  ShieldCheck,
  Users,
  Target,
  TrendingUp,
  ArrowRight,
  Globe,
  Award,
  Zap,
} from "lucide-react";
import { Link } from "react-router-dom";

const About = () => {
  return (
    <main className="elite-about-page">
      <AboutHero />
      <MissionVision />
      <StatsSection />
      <WhyChoose />
      <TeamSection />
      <CallToAction />
    </main>
  );
};

const AboutHero = () => (
  <section className="about-hero">
    <div className="container">
      <div className="hero-content">
        <span className="badge">Our Legacy</span>
        <h1>
          Defining the Standard of{" "}
          <span className="accent">Household Excellence</span>
        </h1>
        <p>
          EliteHome isn't just a platform; it's a complete digital platform
          designed to make everyday life easier for people in Faisalabad. We
          connect customers with trusted service providers for maid services,
          home cleaning, and pest control – all in one place. But we don't stop
          there. We also provide a marketplace where home-based entrepreneurs
          can sell their homemade products, and a job section where skilled
          workers can find employment and build professional CVs. Our goal is
          simple: to create a safe, transparent, and reliable ecosystem where
          customers find quality services, and workers find dignified
          opportunities. Built with modern technology and a focus on community
          needs, we are here to transform the way households access essential
          services.
        </p>
      </div>
      <div className="hero-visual">
        <div className="glass-card">
          <div className="stat">
            <span className="val">15+</span>
            <span className="lab">Years Exp</span>
          </div>
          <div className="stat">
            <span className="val">50k+</span>
            <span className="lab">Professionals</span>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const MissionVision = () => (
  <section className="mission-vision">
    <div className="container">
      <div className="grid">
        <div className="card mission">
          <div className="icon-box">
            <Target size={32} />
          </div>
          <h3>Our Mission</h3>
          <p>
            To empower service professionals and homeowners through a unified
            digital infrastructure that guarantees quality, safety, and mutual
            growth.
          </p>
        </div>
        <div className="card vision">
          <div className="icon-box">
            <Globe size={32} />
          </div>
          <h3>Our Vision</h3>
          <p>
            Becoming the global benchmark for luxury household management and
            professional staff certification by 2030.
          </p>
        </div>
      </div>
    </div>
  </section>
);

const StatsSection = () => {
  const stats = [
    {
      icon: <Users />,
      value: "12,500",
      label: "Active Members",
      color: "emerald",
    },
    {
      icon: <ShieldCheck />,
      value: "100%",
      label: "Verified Safety",
      color: "navy",
    },
    {
      icon: <Award />,
      value: "45+",
      label: "Regional Awards",
      color: "emerald",
    },
    { icon: <Zap />, value: "24/7", label: "Expert Support", color: "navy" },
  ];

  return (
    <section className="stats-section">
      <div className="container">
        <div className="stats-grid">
          {stats.map((s, i) => (
            <div key={i} className={`stat-card ${s.color}`}>
              <div className="s-icon">{s.icon}</div>
              <div className="s-info">
                <h3>{s.value}</h3>
                <p>{s.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const WhyChoose = () => (
  <section className="why-choose">
    <div className="container">
      <header className="section-header">
        <span className="pre-title">Advantage</span>
        <h2>
          Why Professionals <span className="accent">Trust Us</span>
        </h2>
      </header>

      <div className="features-grid">
        <div className="feature-item">
          <div className="f-icon">
            <Award />
          </div>
          <h4>Certified Excellence</h4>
          <p>
            Our curriculum is designed by industry veterans with decades of
            experience in luxury service.
          </p>
        </div>
        <div className="feature-item">
          <div className="f-icon">
            <TrendingUp />
          </div>
          <h4>Career Mobility</h4>
          <p>
            Access exclusive placements in the world's most prestigious
            households and organizations.
          </p>
        </div>
        <div className="feature-item">
          <div className="f-icon">
            <Sparkles />
          </div>
          <h4>Premium Tools</h4>
          <p>
            From CV building to smart scheduling, we provide every tool needed
            for modern service success.
          </p>
        </div>
      </div>
    </div>
  </section>
);

const TeamSection = () => {
  const members = [
    {
      name: "Julian Thorne",
      role: "Founder & CEO",
      img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400",
    },
    {
      name: "Elena Vance",
      role: "Head of Training",
      img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=400",
    },
    {
      name: "Marcus Sterling",
      role: "Chief Technologist",
      img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400",
    },
  ];

  return (
    <section className="team-section">
      <div className="container">
        <header className="section-header">
          <h2>
            The Minds Behind <span className="accent">EliteHome</span>
          </h2>
          <p>
            A collective of experts dedicated to revolutionizing the service
            industry.
          </p>
        </header>

        <div className="team-grid">
          {members.map((m, i) => (
            <div key={i} className="team-card">
              <div className="member-img">
                <img src={m.img} alt={m.name} />
              </div>
              <div className="member-info">
                <h4>{m.name}</h4>
                <span>{m.role}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const CallToAction = () => (
  <section className="cta-section">
    <div className="container">
      <div className="cta-content">
        <h2>Ready to Elevate Your Professional Standards?</h2>
        <p>Join over 50,000 members worldwide today.</p>
        <div className="btns">
          <Link to="/signup" className="btn primary">
            Start Your Journey <ArrowRight size={18} />
          </Link>
          <Link to="/pages/contact" className="btn secondary">
            Consult with Experts
          </Link>
        </div>
      </div>
    </div>
  </section>
);

export { About };
