import React from "react";
import "./SafetyVerification.css";
import { Award, CheckCircle, ShieldCheck, Lock, UserCheck } from "lucide-react";

const SafetyVerification = () => {
  const safetyPoints = [
    {
      title: "Institutional Vetting",
      desc: "Rigorous background checks for every hiring entity.",
    },
    {
      title: "Financial Shield",
      desc: "Secure transaction processing through elite gateways.",
    },
    {
      title: "24/7 Intelligence Support",
      desc: "Operational guidance available globally at all hours.",
    },
    {
      title: "Artisan Rights Protocol",
      desc: "Standardised contracts protecting professional specialists.",
    },
  ];

  return (
    <section className="safety-section">
      <div className="section-container">
        <div className="safety-card">
          <div className="safety-grid">
            <div className="safety-content">
              <div className="badge">Trust Architecture</div>
              <h2>Zero-Variance Safety</h2>
              <p>
                We've engineered the industry's most robust verification
                framework to ensure your professional security and peace of
                mind.
              </p>

              <div className="points-list">
                {safetyPoints.map((item, index) => (
                  <div key={index} className="point-item">
                    <div className="check-icon">
                      <CheckCircle size={18} />
                    </div>
                    <div className="point-text">
                      <h4>{item.title}</h4>
                      <p>{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="safety-visual">
              <div className="shield-ring">
                <div className="shield-core">
                  <ShieldCheck size={80} />
                </div>
                <div className="orbit orbit-1">
                  <Lock size={20} />
                </div>
                <div className="orbit orbit-2">
                  <UserCheck size={20} />
                </div>
                <div className="orbit orbit-3">
                  <Award size={20} />
                </div>
              </div>
              <div className="seal-text">EliteHome Certified Network</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export { SafetyVerification };
