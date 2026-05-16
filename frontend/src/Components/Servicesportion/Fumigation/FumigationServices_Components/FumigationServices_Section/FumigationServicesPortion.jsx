import React from "react";
import { Link } from "react-router-dom";
import "./FumigationServicesPortion.css";
import { Bug, ArrowRight } from "lucide-react";

const FumigationServicesPortion = () => {
  const services = [
    {
      id: 1,
      name: "Cockroach Control",
      description: "Professional cockroach elimination and prevention services",
      price: "PKR 2,500",
      image: "cockroach",
      detailPath: "/services/fumigation/cockroachcontrol",
    },
    {
      id: 2,
      name: "Ant Control",
      description: "Effective ant colony elimination and barrier treatments",
      price: "PKR 2,000",
      image: "ants",
      detailPath: "/services/fumigation/ant-control",
    },
    {
      id: 3,
      name: "Mosquito Control",
      description: "Complete mosquito control for indoor and outdoor areas",
      price: "PKR 3,000",
      image: "mosquito",
      detailPath: "/services/fumigation/mosquito-control",
    },
    {
      id: 4,
      name: "Rodent Control",
      description: "Safe and humane rodent removal and prevention",
      price: "PKR 4,000",
      image: "rodent",
      detailPath: "/services/fumigation/rodentcontrol",
    },
    {
      id: 5,
      name: "Termite Treatment",
      description: "Advanced termite detection and elimination services",
      price: "PKR 5,500",
      image: "termites",
      detailPath: "/services/fumigation/termitetreatment",
    },
    {
      id: 6,
      name: "Bed Bug Treatment",
      description: "Comprehensive bed bug extermination and prevention",
      price: "PKR 4,500",
      image: "bed-bugs",
      detailPath: "/services/fumigation/bed-bug-treatment",
    },
    {
      id: 7,
      name: "Bee / Wasp Removal",
      description: "Safe bee and wasp nest removal by certified experts",
      price: "PKR 3,500",
      image: "bees",
      detailPath: "/services/fumigation/bee-wasp-removal",
    },
    {
      id: 8,
      name: "Commercial Fumigation",
      description: "Large-scale fumigation for commercial properties",
      price: "PKR 15,000",
      image: "commercial",
      detailPath: "/services/fumigation/commercial-fumigation",
    },
  ];
  return (
    <>
      <section className="fumigation-service-list">
        <div className="container">
          <header className="section-header animate-up">
            <span className="sub-tag">Specific Protocols</span>
            <h2 className="section-title">
              Specialized <span className="text-emerald">Eradication</span>{" "}
              Units
            </h2>
            <p className="section-subtitle">
              Targeted molecular solutions engineered for specific biological
              threats.
            </p>
          </header>

          <div className="services-grid">
            {services.map((service, idx) => (
              <article
                key={service.id}
                className={`service-card animate-up delay-${(idx % 3) + 1}`}
              >
                <div className="card-image">
                  <img src={service.image} alt={service.name} />
                  <div className="price-tag">{service.price}</div>
                </div>

                <div className="card-content">
                  <div className="card-top">
                    <div className="icon-badge">
                      <Bug size={18} />
                    </div>
                    <h3 className="card-title">{service.name}</h3>
                  </div>
                  <p className="card-description">{service.description}</p>

                  <div className="card-actions">
                    <Link to={service.detailPath} className="btn-details">
                      Protocol <ArrowRight size={14} />
                    </Link>
                    <Link to="/services/fumigation/booking" className="btn-book">
                      Book Now
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export { FumigationServicesPortion };
