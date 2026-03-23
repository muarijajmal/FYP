import React from "react";
import { Bug, Search, FileCheck, Droplets } from "lucide-react";
import "./FumigationProcess.css"
const FumigationProcess = () => {
  const processSteps = [
    {
      icon: Search,
      title: "Inspection",
      description:
        "Thorough property inspection to identify pest problems and entry points",
    },
    {
      icon: Bug,
      title: "Pest Identification",
      description:
        "Expert identification of pest species for targeted treatment",
    },
    {
      icon: FileCheck,
      title: "Treatment Planning",
      description: "Customized treatment plan based on infestation severity",
    },
    {
      icon: Droplets,
      title: "Safe Fumigation Process",
      description:
        "Professional application using eco-friendly and safe chemicals",
    },
  ];
  return (
    <>
      <section className="process-section">
        <div className="container">
          {/* Header */}
          <header className="process-header">
            <h2 className="process-title">How Our Fumigation Process Works</h2>
            <p className="process-subtitle">
              A systematic approach to effective pest control
            </p>
          </header>

          {/* Steps Grid */}
          <div className="process-grid">
            {processSteps.map((step, index) => (
              <article key={index} className="process-card">
                {/* Icon + Number */}
                <div className="process-icon-wrapper">
                  <div className="process-icon">
                    <step.icon className="icon" />
                  </div>

                  <div className="process-step-number">{index + 1}</div>
                </div>

                {/* Content */}
                <h3 className="process-card-title">{step.title}</h3>

                <p className="process-card-description">{step.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export { FumigationProcess };
