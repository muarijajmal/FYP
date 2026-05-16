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
      title: "Residential Clearing",
      icon: <Home size={32} />,
      desc: "Comprehensive molecular cleansing for family homes, eliminating nests and bio-threats at the source.",
      features: [
        "Eco-Safe Chemical Load",
        "48-Hour Residual Protection",
        "Pet-Friendly Protocols",
      ],
    },
    {
      title: "Commercial Eradication",
      icon: <Building2 size={32} />,
      desc: "Industrial-grade pest denial systems for offices, restaurants, and retail spaces with zero downtime options.",
      features: [
        "Discreet Night Deployment",
        "Compliance Certification",
        "Quarterly Maintenance",
      ],
    },
    {
      title: "Logistics & Warehouse",
      icon: <Warehouse size={32} />,
      desc: "High-volume treatment protocols for storage facilities and transit hubs. Protecting inventory integrity.",
      features: [
        "Pallet-Level Treatment",
        "Thermal Fogging",
        "Systemic Monitoring",
      ],
    },
  ];

  return (
    <section className="fumigation-features-section">
      <div className="container">
        <div className="section-header animate-up">
          <span className="sub-tag">Service Spectrum</span>
          <h2>
            Specialized <span className="text-emerald">Pest Denial</span> Units
          </h2>
          <p>
            Deploying targeted chemical engineering to secure your perimeter
            against biological incursions.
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
              <button className="unit-trigger" onClick={()=> navigate("/services/fumigation/booking")}>
                Deploy Unit <Zap size={14} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export { FumigationFeatures };
