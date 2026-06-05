import React from "react";
import "./HowItWork.css";

const steps = [
  {
    id: 1,
    title: "Sign Up",
    text: "Create your free account and tell us who you are - customer, worker, or seller.",
  },
  {
    id: 2,
    title: "Pick a Service",
    text: "Choose what you need - cleaning services, jobs, marketplace products, or training.",
  },
  {
    id: 3,
    title: "Get Connected",
    text: "We match you with trusted service providers or the best job opportunities.",
  },
  {
    id: 4,
    title: "All Done!",
    text: "Enjoy quality service, earn money, or grow your skills - all in one place.",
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
