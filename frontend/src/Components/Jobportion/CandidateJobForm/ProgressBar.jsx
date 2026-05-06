import React from "react";

const ProgressBar = ({ step }) => {
  const steps = [
    { id: 1, label: "Info" },
    { id: 2, label: "Experience" },
    { id: 3, label: "Schedule" },
    { id: 4, label: "Security" },
    { id: 5, label: "Review" },
  ];

  return (
    <div className="progress-container">
      {steps.map((s) => (
        <div
          key={s.id}
          className={`progress-step ${step === s.id ? "active" : ""} ${
            step > s.id ? "completed" : ""
          }`}
        >
          <div className="step-number">{step > s.id ? "✓" : s.id}</div>
          <span className="step-label">{s.label}</span>
        </div>
      ))}
    </div>
  );
};

export { ProgressBar };
