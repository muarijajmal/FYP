import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { CheckCircle } from "lucide-react";
import "./FumigationPricing.css";

const FumigationPricing = () => {
  const navigate = useNavigate();
  const [selectedPackage, setSelectedPackage] = useState(null);

  const serviceTypeMap = {
    "Basic Package": "General Pest Control",
    "Standard Package": "Comprehensive Pest Control",
    "Premium Package": "Complete Pest Control",
  };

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
      navigate("/fumigation/booking", {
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
    <>
      <section className="pricing-section">
        <div className="container">
          {/* Header */}
          <header className="pricing-header">
            <h2 className="pricing-title">Flexible Pricing Packages</h2>
            <p className="pricing-subtitle">
              Choose the perfect plan for your needs
            </p>
          </header>

          {/* Grid */}
          <div className="pricing-grid">
            {pricingPackages.map((pkg, index) => {
              const isSelected = selectedPackage?.name === pkg.name;

              return (
                <div
                  key={index}
                  className={`pricing-card 
                  ${isSelected ? "active" : ""}
                  ${pkg.popular && !isSelected ? "popular" : ""}
                `}
                >
                  {/* Popular Badge */}
                  {pkg.popular && (
                    <div className="popular-badge">Most Popular</div>
                  )}

                  <div className="pricing-content">
                    <h3 className="package-name">{pkg.name}</h3>

                    <p className="package-description">{pkg.description}</p>

                    <div className="package-price">
                      <span className="price">{pkg.price}</span>
                      <span className="per">/ service</span>
                    </div>

                    {/* Features */}
                    <ul className="features-list">
                      {pkg.features.map((feature, fIndex) => (
                        <li key={fIndex} className="feature-item">
                          <div className="check-icon">
                            <CheckCircle />
                          </div>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Select Button */}
                    <button
                      onClick={() => handleSelectPackage(pkg)}
                      className={`choose-btn ${
                        isSelected ? "primary selected" : "secondary"
                      }`}
                    >
                      {isSelected ? "✓ Selected" : "Select Plan"}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Continue Button */}
          {selectedPackage && (
            <div className="continue-section">
              <button
                onClick={handleContinueToBooking}
                className="continue-btn"
              >
                Continue to Booking
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  );
};

export { FumigationPricing };
