import React from "react";
import { Bug, Search, FileCheck, Droplets } from "lucide-react";
import "./FumigationProcess.css";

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
    <section className="process-section">
      <div className="container">
        {/* Header */}
        <header className="process-header animate-up">
          <span className="badge">The Protocol</span>
          <h2 className="process-title">
            How Our <span className="text-emerald">Fumigation Process</span>{" "}
            Works
          </h2>
          <p className="process-subtitle">
            A systematic approach to effective pest control
          </p>
        </header>

        {/* Steps Grid */}
        <div className="process-grid">
          {processSteps.map((step, index) => (
            <article
              key={index}
              className={`process-card animate-up delay-${index + 1}`}
            >
              <div className="process-icon-wrapper">
                <div className="process-icon">
                  <step.icon size={28} />
                </div>
                <div className="process-step-number">0{index + 1}</div>
              </div>

              <h3 className="process-card-title">{step.title}</h3>
              <p className="process-card-description">{step.description}</p>

              {index < processSteps.length - 1 && (
                <div className="process-connector"></div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export { FumigationProcess };
