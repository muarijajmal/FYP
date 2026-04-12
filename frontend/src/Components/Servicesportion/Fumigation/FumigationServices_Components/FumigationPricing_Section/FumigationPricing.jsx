import React, { useState } from "react";
import { Link } from "react-router-dom";
import { CheckCircle } from "lucide-react";
import "./FumigationPricing.css";

const FumigationPricing = () => {
  const [selectedPackage, setSelectedPackage] = useState("");
  const pricingPackages = [
    {
      name: "Basic Package",
      price: "PKR 3,500",
      description: "Perfect for small apartments and single-room treatments",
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
              const isSelected = selectedPackage === index;

              return (
                <button
                  key={index}
                  onClick={() => setSelectedPackage(index)}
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

                    {/* Button */}
                    <Link
                      to="/fumigation/booking"
                      className={`choose-btn ${
                        isSelected ? "primary" : "secondary"
                      }`}
                      onClick={(e) => e.stopPropagation()}
                    >
                      Choose Plan
                    </Link>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};

export { FumigationPricing };
