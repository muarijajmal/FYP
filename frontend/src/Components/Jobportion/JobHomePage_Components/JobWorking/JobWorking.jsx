import React from "react";
import "./JobWorking.css";
import { User, Briefcase, CheckCircle, ArrowRight } from "lucide-react";

const JobWorking = () => {
  const steps = [
    {
      icon: <User size={28} />,
      title: "Identity Verification",
      desc: "Complete your elite profile with background-checked credentials.",
    },
    {
      icon: <Briefcase size={28} />,
      title: "Opportunity Scan",
      desc: "Browse high-yield roles tailored to your specific mastery level.",
    },
    {
      icon: <CheckCircle size={28} />,
      title: "Protocol Execution",
      desc: "Apply with one click and enter our 72-hour selection cycle.",
    },
  ];

  return (
    <section className="working-section">
      <div className="section-container">
        <header className="working-header">
          <div className="badge">Operational Flow</div>
          <h2>The Elite Pipeline</h2>
          <p>Engineered for speed, efficiency, and professional excellence.</p>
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
