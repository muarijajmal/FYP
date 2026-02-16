import React from "react";

const ProgressBar = ({ step }) => {
  const steps = [
    "Personal",
    "Services",
    "Availability",
    "Bank & Trust",
    "Review",
  ];

  return (
    <>
      <nav className="progress-container">
        {steps.map((label, index) => (
          <div
            key={index}
            className={`progress-step ${step >= index + 1 ? "active" : ""}`}
          >
            <span>{label}</span>
          </div>
        ))}
      </nav>
    </>
  );
};

export  {ProgressBar};
