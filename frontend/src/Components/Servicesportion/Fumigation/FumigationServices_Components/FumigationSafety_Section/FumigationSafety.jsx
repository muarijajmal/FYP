import React from "react";
import { Shield, CheckCircle, Leaf, Award } from "lucide-react";
import "./FumigationSafety.css"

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
    <>
      <section className="safety-section">
        <div className="container">
          {/* Header */}
          <header className="safety-header">
            <h2 className="safety-title">Safety & Protection Guaranteed</h2>
            <p className="safety-subtitle">Your safety is our top priority</p>
          </header>

          {/* Grid */}
          <div className="safety-grid">
            {safetyFeatures.map((feature, index) => (
              <article key={index} className="safety-card">
                {/* Icon */}
                <div className="safety-icon">
                  <feature.icon className="icon" />
                </div>

                {/* Content */}
                <h3 className="safety-card-title">{feature.title}</h3>

                <p className="safety-card-description">{feature.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export { FumigationSafety };
