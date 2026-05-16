import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { CheckCircle, ShieldCheck, ArrowRight } from "lucide-react";
import "./FumigationPricing.css";

const FumigationPricing = () => {
  const navigate = useNavigate();
  const [selectedPackage, setSelectedPackage] = useState(null);

  const pricingPackages = [
    {
      name: "Basic Package",
      price: "PKR 3,500",
      description: "Perfect for small apartments and single-room treatments",
      serviceType: "Cockroach Control",
      features: [
        "Single pest treatment",
        "Basic inspection",
        "1 follow-up visit",
        "30-day warranty",
      ],
    },
    {
      name: "Standard Package",
      price: "PKR 8,500",
      description:
        "Ideal for medium-sized homes and comprehensive pest control",
      serviceType: "Termite Treatment",
      features: [
        "Multiple pest treatment",
        "Detailed inspection",
        "2 follow-up visits",
        "90-day warranty",
        "Prevention guidance",
      ],
      popular: true,
    },
    {
      name: "Premium Package",
      price: "PKR 15,000",
      description:
        "Complete solution for large properties and commercial spaces",
      serviceType: "Commercial Fumigation",
      features: [
        "All pest types covered",
        "Complete property inspection",
        "3 follow-up visits",
        "180-day warranty",
        "Prevention guidance",
        "Priority scheduling",
      ],
    },
  ];

  const handleSelectPackage = (pkg) => {
    setSelectedPackage(pkg);
  };

  const handleContinueToBooking = () => {
    if (selectedPackage) {
      navigate("/services/fumigation/booking", {
        state: {
          selectedPackage: {
            packageName: selectedPackage.name,
            price: selectedPackage.price,
            description: selectedPackage.description,
            serviceType: selectedPackage.serviceType,
            features: selectedPackage.features,
          },
        },
      });
    }
  };

  return (
    <section className="pricing-section">
      <div className="container">
        <header className="pricing-header animate-up">
          <span className="badge">Flexible Pricing</span>
          <h2 className="pricing-title">Flexible <span className="text-emerald">Pricing</span> Packages</h2>
          <p className="pricing-subtitle">
            Choose the perfect plan for your needs. Professional protection within your budget.
          </p>
        </header>

        <div className="pricing-grid">
          {pricingPackages.map((pkg, index) => {
            const isSelected = selectedPackage?.name === pkg.name;

            return (
              <div
                key={index}
                className={`pricing-card animate-up delay-${index + 1} 
                ${isSelected ? "active" : ""}
                ${pkg.popular && !isSelected ? "popular" : ""}
              `}
                onClick={() => handleSelectPackage(pkg)}
              >
                {pkg.popular && (
                  <div className="popular-badge">
                    <ShieldCheck size={14} /> Most Popular
                  </div>
                )}

                <div className="pricing-content">
                  <h3 className="package-name">{pkg.name}</h3>
                  <p className="package-description">{pkg.description}</p>

                  <div className="package-price">
                    <span className="currency">PKR</span>
                    <span className="amount">{pkg.price.replace("PKR ", "").replace(",", "")}</span>
                    <span className="per">/ service</span>
                  </div>

                  <ul className="features-list">
                    {pkg.features.map((feature, fIndex) => (
                      <li key={fIndex} className="feature-item">
                        <div className="check-icon">
                          <CheckCircle size={16} />
                        </div>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    className={`choose-btn ${isSelected ? "selected" : ""}`}
                  >
                    {isSelected ? "✓ Selected" : "Select Plan"}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {selectedPackage && (
          <div className="continue-section animate-up">
             <div className="selected-summary">
              Selected: <strong>{selectedPackage.name}</strong> • Total: <span className="text-emerald">{selectedPackage.price}</span>
            </div>
            <button
              onClick={handleContinueToBooking}
              className="continue-btn"
            >
              Continue to Booking
              <ArrowRight size={20} />
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export { FumigationPricing };
