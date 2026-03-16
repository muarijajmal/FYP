import React from "react";
import "./WhyWorkWithUs.css";
import { CheckCircle, DollarSign, Clock, TrendingUp } from "lucide-react";

const WhyWorkWithUs = () => {
  const features = [
    {
      icon: CheckCircle,
      title: "Verified Employers",
      desc: "All companies are background-checked and verified",
    },
    {
      icon: DollarSign,
      title: "Competitive Pay",
      desc: "Fair wages and transparent salary information",
    },
    {
      icon: Clock,
      title: "Flexible Hours",
      desc: "Find full-time, part-time, or contract positions",
    },
    {
      icon: TrendingUp,
      title: "Career Growth",
      desc: "Training programs and advancement opportunities",
    },
  ];

  return (
    <>
      <section className="why-work-section">
        <header className="section-header">
          <h2>Why Work With Us</h2>
        </header>

        <div className="features-grid">
          {features.map((item, index) => {
            const Icon = item.icon;

            return (
              <article key={index} className="feature-card">
                <div className="feature-icon">
                  <Icon />
                </div>

                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </article>
            );
          })}
        </div>
      </section>
    </>
  );
};

export { WhyWorkWithUs };
