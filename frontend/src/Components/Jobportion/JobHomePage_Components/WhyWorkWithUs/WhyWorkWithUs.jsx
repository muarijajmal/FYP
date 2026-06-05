import React from "react";
import "./WhyWorkWithUs.css";
import {
  CheckCircle2,
  DollarSign,
  Clock,
  TrendingUp,
  Sparkles,
} from "lucide-react";

const WhyWorkWithUs = () => {
  const features = [
    {
      icon: CheckCircle2,
      title: "Verified Employers",
      desc: "Work only with trusted and verified families and companies.",
      color: "#10b981",
    },
    {
      icon: DollarSign,
      title: "Good Salary",
      desc: "Get fair pay that matches your skills and experience.",
      color: "#3b82f6",
    },
    {
      icon: Clock,
      title: "Flexible Timing",
      desc: "Choose full-time, part-time, or flexible shifts that suit you.",
      color: "#f59e0b",
    },
    {
      icon: TrendingUp,
      title: "Skill Development",
      desc: "Free training to improve your skills and grow your career.",
      color: "#8b5cf6",
    },
  ];

  return (
    <section className="why-work-section">
      <div className="section-container">
        <header className="section-head">
          <div className="badge">Why Choose Us</div>
          <h2>Why Work with EliteHome?</h2>
          <p>
            We make it easy for you to find good jobs, get fair pay, and grow
            your career.
          </p>
        </header>

        <div className="features-grid">
          {features.map((item, index) => {
            const Icon = item.icon;
            return (
              <article key={index} className="feature-card">
                <div className="card-top">
                  <div
                    className="icon-box"
                    style={{ "--brand-color": item.color }}
                  >
                    <Icon size={24} />
                    <div className="icon-glow" />
                  </div>
                  <div className="card-ornament">
                    <Sparkles size={14} />
                  </div>
                </div>

                <div className="card-body">
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export { WhyWorkWithUs };
