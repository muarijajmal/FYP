import React from "react";
import {
  ShieldCheck,
  Bug,
  Zap,
  Home,
  Building2,
  Warehouse,
} from "lucide-react";
import "./FumigationFeatures.css";
import { useNavigate } from "react-router-dom";

const FumigationFeatures = () => {
  const navigate = useNavigate();
  const services = [
    {
      title: "Home Pest Control",
      icon: <Home size={32} />,
      desc: "Complete pest removal for your home. We kill bugs and pests at the source.",
      features: [
        "Safe for Kids & Pets",
        "48-Hour Protection",
        "Eco-Friendly Products",
      ],
    },
    {
      title: "Office & Commercial",
      icon: <Building2 size={32} />,
      desc: "Professional pest control for offices, restaurants, and shops. No business interruption.",
      features: [
        "Night Service Available",
        "Safety Certificate",
        "Monthly Check-ups",
      ],
    },
    {
      title: "Warehouse & Storage",
      icon: <Warehouse size={32} />,
      desc: "Heavy-duty pest control for godowns and storage facilities. Protect your stock.",
      features: [
        "Complete Coverage",
        "Deep Fogging Treatment",
        "Regular Monitoring",
      ],
    },
  ];

  return (
    <section className="fumigation-features-section">
      <div className="container">
        <div className="section-header animate-up">
          <span className="sub-tag">Our Services</span>
          <h2>
            Complete <span className="text-emerald">Pest Control</span>{" "}
            Solutions
          </h2>
          <p>
            We remove all types of pests from your home, office, or warehouse.
            Safe, fast, and effective.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service, idx) => (
            <div
              key={idx}
              className={`service-card-elite animate-up shadow-sm delay-${idx + 1}`}
            >
              <div className="icon-box">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.desc}</p>
              <ul className="feature-list">
                {service.features.map((f, i) => (
                  <li key={i}>
                    <ShieldCheck size={14} className="text-emerald" /> {f}
                  </li>
                ))}
              </ul>
              <button
                className="unit-trigger"
                onClick={() => navigate("/services/fumigation/booking")}
              >
                Book This Service <Zap size={14} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export { FumigationFeatures };
