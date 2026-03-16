import React from "react";
import "./SafetyVerification.css";
import { Award, CheckCircle } from "lucide-react";

const SafetyVerification = () => {
  const safetyPoints = [
    "Background-checked employers",
    "Secure payment processing",
    "24/7 support team",
    "Worker rights protection",
    "Insurance verification",
  ];
  return (
    <>
      <section className="safety-section">
        <div className="safety-container">
          <div className="safety-grid">
            <aside className="safety-icon-area">
              <div className="safety-icon-wrapper">
                <Award className="safety-icon" />
              </div>
            </aside>

            <article className="safety-content">
              <header>
                <h2>Safety & Verification</h2>
              </header>

              <p>
                Your safety is our priority. Every employer on our platform
                undergoes thorough verification, including business registration
                checks, insurance verification, and background screening.
              </p>

              <ul className="safety-list">
                {safetyPoints.map((item, index) => (
                  <li key={index}>
                    <CheckCircle className="list-icon" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </section>
    </>
  );
};

export { SafetyVerification };
