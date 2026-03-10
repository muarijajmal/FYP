import React from "react";
import "./States.css";

const States = () => {
  const stats = [
    { value: "10K+", label: "Happy Customers" },
    { value: "500+", label: "Service Providers" },
    { value: "50+", label: "Cities Covered" },
    { value: "24/7", label: "Customer Support" },
  ];
  return (
    <>
      <section className="stats-section">
        <div className="stats-container">
          {stats.map((stat) => (
            <article key={stat.label} className="stat-card">
              <h3 className="stat-value">{stat.value}</h3>

              <p className="stat-label">{stat.label}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
};

export { States };
