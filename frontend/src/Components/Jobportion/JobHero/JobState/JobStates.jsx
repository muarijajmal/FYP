import React from "react";
import { Users, Briefcase, CheckCircle } from "lucide-react";
import "./JobStates.css"

const JobStates = () => {
  const stats = [
    { label: "Jobs Available", value: "2,847", icon: Briefcase },
    { label: "Verified Employers", value: "1,523", icon: CheckCircle },
    { label: "Active Workers", value: "12,459", icon: Users },
  ];
  return (
    <>
      <section className="hero-stats">
        <div className="stats-grid">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="stat-card">
                <div className="stat-top">
                  <Icon className="stat-icon" />
                  <span className="stat-label">{stat.label}</span>
                </div>

                <div className="stat-value">{stat.value}</div>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
};

export { JobStates };
