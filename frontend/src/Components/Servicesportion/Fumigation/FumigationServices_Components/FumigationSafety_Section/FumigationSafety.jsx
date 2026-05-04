import React from "react";
import { Shield, CheckCircle, Leaf, Award } from "lucide-react";
import "./FumigationSafety.css";

const FumigationSafety = () => {
  const safetyFeatures = [
    {
      icon: Leaf,
      title: "Eco-friendly Chemicals",
      description: "We use environmentally safe and approved pesticides",
    },
    {
      icon: Shield,
      title: "Safe for Pets & Families",
      description: "All treatments are safe for your loved ones",
    },
    {
      icon: Award,
      title: "Certified Experts",
      description: "Our team consists of licensed pest control professionals",
    },
    {
      icon: CheckCircle,
      title: "Professional Equipment",
      description: "State-of-the-art fumigation equipment and technology",
    },
  ];

  return (
    <section className="safety-section">
      <div className="container">
          <header className="safety-header animate-up">
            <span className="sub-tag">Quality Assurance</span>
            <h2 className="safety-title">
              Safety & Protection{" "}
              <span className="text-emerald">Guaranteed</span>
            </h2>
            <p className="safety-subtitle">Your safety is our top priority</p>
          </header>
        <div className="safety-content-wrapper">
          <div className="safety-text-side">
            <div className="safety-grid">
              {safetyFeatures.map((feature, index) => (
                <article
                  key={index}
                  className={`safety-card animate-up delay-${index + 1}`}
                >
                  <div className="safety-icon">
                    <feature.icon size={30} />
                  </div>
                  <div className="card-info">
                    <h3 className="safety-card-title">{feature.title}</h3>
                    <p className="safety-card-description">
                      {feature.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
          <div className="safety-visual animate-up">
            <img
              src="https://images.unsplash.com/photo-1584622781564-1d9876a13d00?auto=format&fit=crop&q=80&w=1200"
              alt="Safe Fumigation Environment"
              className="safety-main-img"
            />
            <div className="safety-floating-badge">
              <span className="year">100%</span>
              <span className="text">Bio-Safe</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export { FumigationSafety };
