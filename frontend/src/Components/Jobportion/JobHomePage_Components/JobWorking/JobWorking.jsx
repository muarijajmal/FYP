import React from "react";
import "./JobWorking.css";
import { User, Briefcase, CheckCircle, ArrowRight } from "lucide-react";

const JobWorking = () => {
  const steps = [
    {
      icon: <User size={28} />,
      title: "Create Your Profile",
      desc: "Sign up and tell us about your skills and experience.",
    },
    {
      icon: <Briefcase size={28} />,
      title: "Find Jobs",
      desc: "Browse jobs that match your skills and experience level.",
    },
    {
      icon: <CheckCircle size={28} />,
      title: "Apply & Get Hired",
      desc: "Apply with one click. Employers contact you within 3 days.",
    },
  ];

  return (
    <section className="working-section">
      <div className="section-container">
        <header className="working-header">
          <div className="badge">How It Works</div>
          <h2>3 Simple Steps to Get Hired</h2>
          <p>Fast, easy, and professional - start your career journey today.</p>
        </header>

        <div className="steps-container">
          {steps.map((step, index) => (
            <div key={index} className="working-step">
              <div className="icon-wrapper">
                {step.icon}
                <div className="step-number">{index + 1}</div>
              </div>
              <div className="step-content">
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </div>
              {index < steps.length - 1 && (
                <div className="step-divider">
                  <ArrowRight size={24} />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export { JobWorking };
