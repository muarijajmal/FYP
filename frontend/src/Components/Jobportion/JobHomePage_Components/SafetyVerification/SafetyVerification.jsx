import React from "react";
import "./SafetyVerification.css";
import { Award, CheckCircle, ShieldCheck, Lock, UserCheck } from "lucide-react";

const SafetyVerification = () => {
  const safetyPoints = [
    {
      title: "Employer Background Check",
      desc: "We verify every employer before they can hire.",
    },
    {
      title: "Secure Payments",
      desc: "Your payments are safe and protected.",
    },
    {
      title: "24/7 Support",
      desc: "We're here to help you anytime, day or night.",
    },
    {
      title: "Worker Rights Protection",
      desc: "Clear contracts that protect your rights as a worker.",
    },
  ];

  return (
    <section className="safety-section">
      <div className="section-container">
        <div className="safety-card">
          <div className="safety-grid">
            <div className="safety-content">
              <div className="badge">Your Safety Matters</div>
              <h2>We Keep You Safe & Secure</h2>
              <p>
                We verify everyone on our platform so you can work with peace of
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
              <div className="seal-text">EliteHome Trusted Network</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export { SafetyVerification };
