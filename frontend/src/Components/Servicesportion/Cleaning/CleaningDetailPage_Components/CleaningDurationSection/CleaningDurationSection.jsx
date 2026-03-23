import React, { useState } from "react";
import { CheckCircle, Clock } from "lucide-react";
import "./CleaningDurationSection.css"

const CleaningDurationSection = () => {
  const [selectedDuration, setSelectedDuration] = useState(null);
  const durations = [
    {
      id: "on-demand",
      title: "On-Demand",
      duration: "2-4 hours",
      price: "$50-80",
      description: "Quick cleaning service for immediate needs",
    },
    {
      id: "part-time",
      title: "Part-Time",
      duration: "4-6 hours daily",
      price: "$80-120",
      description: "Regular part-time assistance",
    },
    {
      id: "full-time",
      title: "Full-Time",
      duration: "8-10 hours",
      price: "$150-200",
      description: "Complete daily housekeeping",
    },
    {
      id: "live-in",
      title: "Live-In Maid",
      duration: "24/7",
      price: "$800-1200/week",
      description: "Round-the-clock assistance",
    },
  ];
  return (
    <>
      <section className="duration-section">
        <div className="container">
          {/* Header */}
          <header className="section-header">
            <h2>Select Service Duration</h2>
            <p>Choose the duration that best fits your needs</p>
          </header>

          {/* Cards */}
          <div className="duration-grid">
            {durations.map((duration) => (
              <article
                key={duration.id}
                onClick={() => setSelectedDuration(duration.id)}
                className={`duration-card ${
                  selectedDuration === duration.id ? "active" : ""
                }`}
              >
                <div className="card-header">
                  <h3>{duration.title}</h3>
                  {selectedDuration === duration.id && (
                    <CheckCircle className="icon blue" />
                  )}
                </div>

                <div className="time">
                  <Clock className="icon" />
                  <span>{duration.duration}</span>
                </div>

                <p className="price">{duration.price}</p>
                <p className="desc">{duration.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export { CleaningDurationSection };
