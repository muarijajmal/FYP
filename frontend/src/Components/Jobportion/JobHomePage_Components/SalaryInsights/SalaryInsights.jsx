import React from "react";
import "./SalaryInsights.css";
import { TrendingUp } from "lucide-react";

const SalaryInsights = () => {
  const salaryInsights = [
    {
      role: "Residential Cleaner",
      salary: "PKR 35,000 - 45,000",
      trend: "+5%",
    },

    { role: "Housekeeping Staff", salary: "PKR 30,000 - 40,000", trend: "+4%" },
    { role: "Laundry Technician", salary: "PKR 25,000 - 35,000", trend: "+6%" },

    {
      role: "Pest Control Technician",
      salary: "PKR 38,000 - 50,000",
      trend: "+6%",
    },
  ];
  return (
    <>
      <section className="salary-insights-section">
        <h2>Salary Insights for Jobs</h2>
        <div className="insights-container">
          {salaryInsights.map((insight, index) => (
            <div key={index} className="insight-card">
              <div className="insight-header">
                <h3>{insight.role}</h3>
                <span className="trend">
                  <TrendingUp className="icon" /> {insight.trend}
                </span>
              </div>
              <p className="salary">{insight.salary}</p>
              <p className="note">Annual average</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
};

export { SalaryInsights };
