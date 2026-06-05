import React from "react";
import { Shield, CheckCircle, Leaf, Award } from "lucide-react";
import "./FumigationSafety.css";

const FumigationSafety = () => {
  const safetyFeatures = [
    {
      icon: Leaf,
      title: "Eco-Friendly Products",
      description:
        "We use safe and approved chemicals that are good for the environment.",
    },
    {
      icon: Shield,
      title: "Safe for Family & Pets",
      description:
        "All our treatments are completely safe for your loved ones.",
    },
    {
      icon: Award,
      title: "Certified Experts",
      description:
        "Our team has licensed and trained pest control professionals.",
    },
    {
      icon: CheckCircle,
      title: "Modern Equipment",
      description:
        "We use the latest and safest fumigation equipment and technology.",
    },
  ];

  return (
    <section className="safety-section">
      <div className="container">
        <header className="safety-header animate-up">
          <span className="sub-tag">Our Promise</span>
          <h2 className="safety-title">
            Safe & Reliable <span className="text-emerald">Pest Control</span>
          </h2>
          <p className="safety-subtitle">
            Your family's safety is our number one priority
          </p>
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
              src="/imges/fumigation.avif"
              alt="Safe Pest Control"
              className="safety-main-img"
              onError={(e) => {
                e.target.src =
                  "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=800";
              }}
            />
            <div className="safety-floating-badge">
              <span className="year">100%</span>
              <span className="text">Safe & Effective</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export { FumigationSafety };
