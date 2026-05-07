import React from "react";
import "./HowItWork.css";

const steps = [
  {
    id: 1,
    title: "Create Profile",
    text: "Join our elite community and set up your professional or household profile.",
  },
  {
    id: 2,
    title: "Choose Domain",
    text: "Select from cleaning, jobs, marketplace, or training modules.",
  },
  {
    id: 3,
    title: "Connect",
    text: "Get matched with high-end services or top-tier career placements.",
  },
  {
    id: 4,
    title: "Excellence",
    text: "Enjoy seamless management and premium results every single time.",
  },
];

const HowItWork = () => {
  return (
    <section className="how-it-works">
      <div className="how-it-works-container">
        <div className="how-it-works-header">
          <h2 className="how-it-works-title">How EliteHome Works</h2>
          <p className="how-it-works-subtitle">
            A simple 4-step process designed for absolute efficiency and
            transparency.
          </p>
        </div>

        <div className="steps-grid">
          {steps.map((step) => (
            <div key={step.id} className="step-card">
              <div className="step-num">{step.id}</div>
              <h3 className="step-card-title">{step.title}</h3>
              <p className="step-card-text">{step.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export { HowItWork };
