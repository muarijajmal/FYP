import React from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Bug,
  CheckCircle,
  ChevronDown,
  Shield,
  Clock,
  Award,
  ArrowLeft,
  Building2,
  Calendar,
  FileText,
  Briefcase,
} from "lucide-react";
import { useState } from "react";
import "./CommercialFumigation.css";

const CommercialFumigation = () => {
  const [openFaq, setOpenFaq] = useState(null);

  const processSteps = [
    {
      title: "Site Assessment",
      description:
        "Comprehensive evaluation of commercial property and pest issues",
    },
    {
      title: "Custom Treatment Plan",
      description: "Tailored fumigation strategy for your business type",
    },
    {
      title: "Scheduled Treatment",
      description: "Minimal-disruption fumigation during off-hours if needed",
    },
    {
      title: "Compliance & Reporting",
      description: "Documentation and certificates for regulatory compliance",
    },
  ];

  const benefits = [
    "Protect your business reputation",
    "Health code compliance",
    "Customized treatment schedules",
    "Minimal business disruption",
    "Certified commercial specialists",
    "Annual service contracts available",
  ];

  const safetyPoints = [
    "Industry-standard protocols",
    "After-hours service available",
    "Safe for commercial equipment",
    "Proper ventilation procedures",
    "Licensed for commercial use",
    "Full liability insurance",
  ];

  const faqs = [
    {
      question: "What businesses do you serve?",
      answer:
        "We serve restaurants, hotels, warehouses, offices, retail stores, hospitals, schools, food processing facilities, and all commercial properties requiring pest control.",
    },
    {
      question: "Do you work during business hours?",
      answer:
        "We offer flexible scheduling including after-hours, weekends, and holidays to minimize disruption to your business operations.",
    },
    {
      question: "Will treatment affect my equipment?",
      answer:
        "Our treatments are safe for commercial equipment, electronics, and inventory when proper protocols are followed. We take special precautions for sensitive areas.",
    },
    {
      question: "Do you provide compliance certificates?",
      answer:
        "Yes, we provide detailed treatment reports, compliance certificates, and documentation required for health inspections and regulatory audits.",
    },
    {
      question: "What about food safety?",
      answer:
        "For food service businesses, we use food-safe products and follow strict FDA and local health department guidelines to ensure complete safety.",
    },
  ];

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const navigate = useNavigate();

  const handleBookService = () => {
    navigate("/fumigation/booking");
  };

  return (
    <>
      <div className="commercial_fumigation">
        {/* Hero Section */}
        <section className="commercial_hero">
          <div className="commercial_hero_container">
            <Link to="/services/fumigationpage" className="commercial_back_btn">
              <ArrowLeft size={20} />
              Back to Services
            </Link>
            <div className="commercial_hero_content">
              <div className="commercial_hero_icon">
                <Building2 size={40} />
              </div>
              <h1 className="commercial_hero_title">
                Commercial Fumigation Services
              </h1>
            </div>
            <p className="commercial_hero_subtitle">
              Professional large-scale fumigation for commercial properties.
              Protect your business, employees, and reputation.
            </p>
          </div>
        </section>

        {/* Service Description */}
        <section className="commercial_description">
          <div className="commercial_container">
            <div className="commercial_description_grid">
              <div className="commercial_description_content">
                <h2 className="commercial_section_title">
                  Commercial Pest Control Excellence
                </h2>
                <p className="commercial_description_text">
                  Pest infestations in commercial properties can damage your
                  reputation, violate health codes, and result in costly fines.
                  Our commercial fumigation service provides comprehensive pest
                  management for businesses of all sizes.
                </p>
                <p className="commercial_description_text">
                  We understand the unique challenges of commercial pest
                  control—from maintaining compliance to minimizing business
                  disruption. Our certified specialists work with you to create
                  customized treatment plans that fit your schedule and industry
                  requirements.
                </p>
                <div className="commercial_features">
                  <div className="commercial_feature">
                    <Shield size={20} />
                    <span>Annual Contracts</span>
                  </div>
                  <div className="commercial_feature">
                    <Award size={20} />
                    <span>Licensed Commercial</span>
                  </div>
                  <div className="commercial_feature">
                    <Clock size={20} />
                    <span>24/7 Emergency</span>
                  </div>
                </div>
              </div>
              <div className="commercial_description_image">
                <Building2 size={256} className="commercial_image_icon" />
              </div>
            </div>
          </div>
        </section>

        {/* Treatment Process */}
        <section className="commercial_process">
          <div className="commercial_container">
            <div className="commercial_section_header">
              <h2 className="commercial_section_title">
                Our Commercial Process
              </h2>
              <p className="commercial_section_subtitle">
                Professional fumigation for commercial properties
              </p>
            </div>
            <div className="commercial_process_grid">
              {processSteps.map((step, index) => (
                <div key={index} className="commercial_process_card">
                  <div className="commercial_process_number">{index + 1}</div>
                  <h3 className="commercial_process_title">{step.title}</h3>
                  <p className="commercial_process_description">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Benefits & Safety */}
        <section className="commercial_benefits">
          <div className="commercial_container">
            <div className="commercial_benefits_grid">
              <div>
                <h2 className="commercial_section_title">
                  Benefits of Our Service
                </h2>
                <div className="commercial_list">
                  {benefits.map((benefit, index) => (
                    <div key={index} className="commercial_list_item">
                      <CheckCircle size={24} />
                      <span>{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <h2 className="commercial_section_title">
                  Safety & Compliance
                </h2>
                <div className="commercial_list">
                  {safetyPoints.map((point, index) => (
                    <div key={index} className="commercial_list_item">
                      <Shield size={24} />
                      <span>{point}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section className="commercial_pricing">
          <div className="commercial_container">
            <div className="commercial_section_header">
              <h2 className="commercial_section_title">Estimated Pricing</h2>
              <p className="commercial_section_subtitle">
                Customized pricing for commercial properties
              </p>
            </div>
            <div className="commercial_pricing_card">
              <div className="commercial_price">Starting from PKR 15,000</div>
              <p className="commercial_price_subtitle">
                For commercial fumigation service
              </p>
              <div className="commercial_price_grid">
                <div className="commercial_price_item">
                  <CheckCircle size={20} />
                  <span>Complete property assessment</span>
                </div>
                <div className="commercial_price_item">
                  <CheckCircle size={20} />
                  <span>Customized treatment plan</span>
                </div>
                <div className="commercial_price_item">
                  <CheckCircle size={20} />
                  <span>Compliance documentation</span>
                </div>
                <div className="commercial_price_item">
                  <CheckCircle size={20} />
                  <span>Follow-up inspections</span>
                </div>
              </div>
              <p className="commercial_price_note">
                *Pricing varies by property size, business type, and service
                frequency. Annual contracts available
              </p>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="commercial_faq">
          <div className="commercial_container">
            <div className="commercial_section_header">
              <h2 className="commercial_section_title">
                Frequently Asked Questions
              </h2>
            </div>
            <div className="commercial_faq_list">
              {faqs.map((faq, index) => (
                <div key={index} className="commercial_faq_item">
                  <button
                    onClick={() => toggleFaq(index)}
                    className="commercial_faq_question"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`commercial_faq_icon ${openFaq === index ? "rotated" : ""}`}
                    />
                  </button>
                  {openFaq === index && (
                    <div className="commercial_faq_answer">
                      <p>{faq.answer}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="commercial_cta">
          <div className="commercial_cta_container">
            <h2 className="commercial_cta_title">
              Protect Your Business Today
            </h2>
            <p className="commercial_cta_subtitle">
              Professional commercial fumigation with minimal disruption and
              maximum results.
            </p>
            <button onClick={handleBookService} className="commercial_cta_btn">
              Book This Service
            </button>
          </div>
        </section>
      </div>
    </>
  );
};

export { CommercialFumigation };
