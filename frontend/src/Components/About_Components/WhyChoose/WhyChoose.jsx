import React from "react";
import { Users, Award, CheckCircle, TrendingUp } from "lucide-react";
import "./WhyChoose.css"
const WhyChoose = () => {
  const reasons = [
    {
      icon: Award,
      title: "Quality Service",
      description:
        "Professional cleaning services with guaranteed satisfaction",
    },
    {
      icon: Users,
      title: "Expert Team",
      description: "Trained and certified cleaning professionals",
    },
    {
      icon: CheckCircle,
      title: "Trusted Platform",
      description: "Verified providers and secure transactions",
    },
    {
      icon: TrendingUp,
      title: "Career Growth",
      description: "Training and development opportunities",
    },
  ];
  return (
    <>
      <section className="whychoose-section">
        <div className="whychoose-container">
          {/* Header */}
          <header className="whychoose-header">
            <h2>Why Choose EliteHome</h2>
            <p>We're committed to providing the best experience for everyone</p>
          </header>

          {/* Reasons Grid */}
          <div className="whychoose-grid">
            {reasons.map((reason) => {
              const Icon = reason.icon;

              return (
                <article key={reason.title} className="whychoose-card">
                  <div className="icon-box">
                    <Icon size={32} />
                  </div>

                  <h3>{reason.title}</h3>
                  <p>{reason.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};

export { WhyChoose };
