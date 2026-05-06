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
      title: "Verified Authority",
      desc: "Connect exclusively with background-checked corporate and estate entities.",
      color: "#10b981",
    },
    {
      icon: DollarSign,
      title: "Yield Optimisation",
      desc: "Tiered compensation models ensuring fair market value for elite skills.",
      color: "#3b82f6",
    },
    {
      icon: Clock,
      title: "Active Dynamics",
      desc: "Engineered flexibility: choose from full-spectrum or modular shifts.",
      color: "#f59e0b",
    },
    {
      icon: TrendingUp,
      title: "Protocol Mastery",
      desc: "Exclusive training pathways to elevate standard skillsets to elite mastery.",
      color: "#8b5cf6",
    },
  ];

  return (
    <section className="why-work-section">
      <div className="section-container">
        <header className="section-head">
          <div className="badge">Specialist Advantage</div>
          <h2>Why Architect Your Career with EliteHome?</h2>
          <p>
            We've deconstructed standard employment to build a more resilient
            ecosystem for specialists.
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
