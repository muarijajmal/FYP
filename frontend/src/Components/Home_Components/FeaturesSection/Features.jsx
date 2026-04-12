import React from "react";
import {
  ArrowRight,
  Sparkles,
  Briefcase,
  ShoppingBag,
  GraduationCap,
} from "lucide-react";
import { Link } from "react-router-dom";
import "./Features.css";

const Features = () => {
  const features = [
    {
      title: "Services",
      description: "Book professional home services easily.",
      icon: Sparkles,
      link: "/services",
    },
    {
      title: "Find Jobs",
      description: "Explore cleaning and household job opportunities.",
      icon: Briefcase,
      link: "/jobhome",
    },
    {
      title: "Marketplace",
      description: "Buy and sell cleaning tools and household products.",
      icon: ShoppingBag,
      link: "/marketplace",
    },
    {
      title: "Career Tools",
      description: "Build your CV and prepare for job interviews.",
      icon: GraduationCap,
      link: "/career",
    },
  ];

  return (
    <>
      <section className="features-section">
        <div className="features-container">
          {/* Section Heading */}
          <header className="features-header">
            <h2>Everything You Need in One Place</h2>

            <p>
              From cleaning services to career development, we've got you
              covered
            </p>
          </header>

          {/* Features Grid */}
          <div className="features-grid">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <Link
                  to={feature.link}
                  key={feature.title}
                  className="feature-card"
                >
                  <div className="feature-icon">
                    <Icon size={24} />
                  </div>

                  <h3>{feature.title}</h3>

                  <p>{feature.description}</p>

                  <div className="feature-link">
                    Learn More
                    <ArrowRight size={16} />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};

export { Features };
