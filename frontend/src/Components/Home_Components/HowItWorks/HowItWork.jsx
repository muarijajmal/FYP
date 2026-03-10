import React from "react";
import "./HowItWork.css"

const HowItWork = () => {
  const steps = [
    {
      number: "1",
      title: "Create Your Account",
      description: "Sign up in minutes and access all platform features",
    },
    {
      number: "2",
      title: "Choose Your Service",
      description: "Browse cleaning services, jobs, or marketplace products",
    },
    {
      number: "3",
      title: "Get Started",
      description: "Book services, apply for jobs, or list your products",
    },
  ];
  return (
    <>
      <section className="how-section">
        <div className="how-container">
          {/* Section Header */}
          <header className="how-header">
            <h2>How It Works</h2>
            <p>Simple steps to get started</p>
          </header>

          {/* Steps */}
          <div className="how-grid">
            {steps.map((step) => (
              <article key={step.number} className="how-card">
                <div className="step-circle">{step.number}</div>

                <h3>{step.title}</h3>

                <p>{step.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export { HowItWork };
