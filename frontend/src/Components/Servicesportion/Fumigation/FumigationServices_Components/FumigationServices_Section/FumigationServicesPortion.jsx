import React from "react";
import { Link } from "react-router-dom";
import "./FumigationServicesPortion.css";
import { Bug, ArrowRight } from "lucide-react";

const FumigationServicesPortion = () => {
  const services = [
    {
      id: 1,
      name: "Cockroach Control",
      description: "Get rid of cockroaches completely from your home.",
      price: "PKR 2,500",
      image: "/imges/cockroach.avif",
      detailPath: "/services/fumigation/cockroachcontrol",
    },
    {
      id: 2,
      name: "Ant Control",
      description: "Remove ant colonies and stop them from coming back.",
      price: "PKR 2,000",
      image: "/imges/ants.avif",
      detailPath: "/services/fumigation/ant-control",
    },
    {
      id: 3,
      name: "Mosquito Control",
      description: "Kill mosquitoes inside and outside your home.",
      price: "PKR 3,000",
      image: "/imges/mosquito.avif",
      detailPath: "/services/fumigation/mosquito-control",
    },
    {
      id: 4,
      name: "Rodent Control",
      description: "Safe removal of rats and mice from your property.",
      price: "PKR 4,000",
      image: "/imges/Rodent.avif",
      detailPath: "/services/fumigation/rodentcontrol",
    },
    {
      id: 5,
      name: "Termite Treatment",
      description: "Protect your furniture and home from termite damage.",
      price: "PKR 5,500",
      image: "/imges/Termite.avif",
      detailPath: "/services/fumigation/termitetreatment",
    },
    {
      id: 6,
      name: "Bed Bug Treatment",
      description: "Remove bed bugs from mattresses and furniture completely.",
      price: "PKR 4,500",
      image: "/imges/Bed Bug.avif",
      detailPath: "/services/fumigation/bed-bug-treatment",
    },
    {
      id: 7,
      name: "Bee / Wasp Removal",
      description: "Safe removal of bee and wasp nests by experts.",
      price: "PKR 3,500",
      image: "/imges/Bee.avif",
      detailPath: "/services/fumigation/bee-wasp-removal",
    },
    {
      id: 8,
      name: "Commercial Fumigation",
      description:
        "Large-scale pest control for offices, factories, and shops.",
      price: "PKR 15,000",
      image: "/imges/Commercial.avif",
      detailPath: "/services/fumigation/commercial-fumigation",
    },
  ];

  return (
    <>
      <section className="fumigation-service-list">
        <div className="container">
          <header className="section-header animate-up">
            <span className="sub-tag">Our Pest Control Services</span>
            <h2 className="section-title">
              Complete <span className="text-emerald">Pest Control</span>
              Solutions
            </h2>
            <p className="section-subtitle">
              We remove all types of pests from your home and office. Fast,
              safe, and effective.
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
                      View Details <ArrowRight size={14} />
                    </Link>
                    <Link
                      to="/services/fumigation/booking"
                      className="btn-book"
                    >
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
