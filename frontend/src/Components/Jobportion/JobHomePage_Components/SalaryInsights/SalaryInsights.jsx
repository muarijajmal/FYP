import React from "react";
import "./SalaryInsights.css";
import { TrendingUp, DollarSign, ArrowUpRight, Activity } from "lucide-react";

const SalaryInsights = () => {
  const salaryInsights = [
    {
      role: "Molecular Sanitarian",
      salary: "PKR 45,000 - 65,000",
      trend: "+8.4%",
      intensity: "High Demand",
    },
    {
      role: "Estate Curator",
      salary: "PKR 40,000 - 55,000",
      trend: "+6.1%",
      intensity: "Premium",
    },
    {
      role: "Textile Specialist",
      salary: "PKR 35,000 - 45,000",
      trend: "+12.2%",
      intensity: "Rising",
    },
    {
      role: "Eco-Control Expert",
      salary: "PKR 50,000 - 75,000",
      trend: "+5.3%",
      intensity: "Stable",
    },
  ];

  return (
    <section className="salary-insights-section">
      <div className="section-container">
        <header className="section-head">
          <div className="title-box">
            <h2>Yield Intelligence</h2>
            <p>Data-driven compensation metrics for professional growth.</p>
          </div>
        </header>

        <div className="insights-grid">
          {salaryInsights.map((insight, index) => (
            <div key={index} className="insight-card">
              <div className="card-top">
                <div className="role-info">
                  <h3>{insight.role}</h3>
                  <div className="intensity-badge">
                    <Activity size={10} />
                    <span>{insight.intensity}</span>
                  </div>
                </div>
                <div className="trend-box">
                  <TrendingUp size={16} />
                  <span>{insight.trend}</span>
                </div>
              </div>

              <div className="salary-display">
                <span className="currency">PKR</span>
                <span className="amount">{insight.salary}</span>
              </div>

              <div className="card-footer">
                <p>Market benchmark per month</p>
                <button className="expand-btn">
                  <ArrowUpRight size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export { SalaryInsights };
