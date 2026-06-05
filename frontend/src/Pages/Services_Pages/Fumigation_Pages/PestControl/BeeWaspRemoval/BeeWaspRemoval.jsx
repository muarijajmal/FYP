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
  Home,
  Eye,
  Target,
  AlertTriangle,
  Droplet,
} from "lucide-react";
import { useState } from "react";
import "./BeeWaspRemoval.css";

const BeeWaspRemoval = () => {
  const [openFaq, setOpenFaq] = useState(null);

  const processSteps = [
    {
      title: "Inspection & Identification",
      description:
        "Identify bee/wasp species, locate nest, and assess risk level",
    },
    {
      title: "Safety Preparation",
      description:
        "Protective gear setup and area preparation for safe removal",
    },
    {
      title: "Professional Removal",
      description:
        "Safe removal or relocation of nest using specialized equipment",
    },
    {
      title: "Prevention & Sealing",
      description: "Seal entry points and apply preventive treatments",
    },
  ];

  const benefits = [
    "Safe removal for you and your family",
    "Live bee relocation available",
    "Same-day emergency service",
    "Protection for allergic individuals",
    "Certified bee removal experts",
    "30-day service warranty",
  ];

  const safetyPoints = [
    "Full protective equipment used",
    "Eco-friendly removal methods",
    "Safe for children and pets",
    "No harmful chemicals near food",
    "Licensed pest control professionals",
    "Emergency response available",
  ];

  const faqs = [
    {
      question: "Are bees protected by law?",
      answer:
        "Yes, many bee species are protected. Whenever possible, we relocate bees rather than exterminate them. For wasps and aggressive species, removal may be necessary for safety.",
    },
    {
      question: "How dangerous are wasps?",
      answer:
        "Wasps can be aggressive and sting multiple times. Their stings are painful and can cause severe allergic reactions. Professional removal is strongly recommended for wasp nests.",
    },
    {
      question: "Can I remove a nest myself?",
      answer:
        "We strongly advise against DIY removal. Without proper training and equipment, you risk multiple stings and serious injury. Professional removal ensures safety.",
    },
    {
      question: "How much does removal cost?",
      answer:
        "Bee removal starts at PKR 3,500, wasp removal at PKR 4,000. Prices vary based on nest location, size, and accessibility. Emergency services may incur additional charges.",
    },
    {
      question: "What if someone is allergic?",
      answer:
        "If you have allergic family members, please inform us during booking. We prioritize such cases for immediate response and take extra precautions during removal.",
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
      <div className="bee_wasp_removal">
        {/* Hero Section */}
        <section className="bee_wasp_hero">
          <div className="bee_wasp_hero_container">
            <Link to="/services/fumigationpage" className="bee_wasp_back_btn">
              <ArrowLeft size={20} />
              Back to Services
            </Link>
            <div className="bee_wasp_hero_content">
              <div className="bee_wasp_hero_icon">
                <Bug size={40} />
              </div>
              <div>
                <h1 className="bee_wasp_hero_title">Bee & Wasp Removal</h1>
                <div className="bee_wasp_hero_badges">
                  <span className="bee_wasp_hero_badge">
                    Emergency Response
                  </span>
                  <span className="bee_wasp_hero_badge">
                    Live Bee Relocation
                  </span>
                </div>
              </div>
            </div>
            <p className="bee_wasp_hero_subtitle">
              Professional and safe removal of bees, wasps, and hornets.
              Emergency service available for immediate response.
            </p>
          </div>
        </section>

        {/* Service Description */}
        <section className="bee_wasp_description">
          <div className="bee_wasp_container">
            <div className="bee_wasp_description_grid">
              <div className="bee_wasp_description_content">
                <h2 className="bee_wasp_section_title">
                  Safe & Professional Removal
                </h2>
                <p className="bee_wasp_description_text">
                  Bees and wasps can pose serious risks, especially for those
                  with allergies. Our professional removal service ensures safe
                  elimination or relocation of stinging insects from your
                  property.
                </p>
                <p className="bee_wasp_description_text">
                  For honey bees, we prioritize live relocation whenever
                  possible to protect these vital pollinators. For wasps and
                  aggressive species, we use safe, targeted treatments to
                  eliminate the threat quickly and effectively.
                </p>
                <div className="bee_wasp_features">
                  <div className="bee_wasp_feature">
                    <Shield size={20} />
                    <span>30-Day Warranty</span>
                  </div>
                  <div className="bee_wasp_feature">
                    <Award size={20} />
                    <span>Certicated Experts</span>
                  </div>
                  <div className="bee_wasp_feature">
                    <Clock size={20} />
                    <span>Emergency Service</span>
                  </div>
                </div>
              </div>
              <div className="bee_wasp_description_image">
                <AlertTriangle size={256} className="bee_wasp_image_icon" />
              </div>
            </div>
          </div>
        </section>

        {/* Treatment Process */}
        <section className="bee_wasp_process">
          <div className="bee_wasp_container">
            <div className="bee_wasp_section_header">
              <h2 className="bee_wasp_section_title">Our Removal Process</h2>
              <p className="bee_wasp_section_subtitle">
                Systematic approach to safe bee/wasp removal
              </p>
            </div>
            <div className="bee_wasp_process_grid">
              {processSteps.map((step, index) => (
                <div key={index} className="bee_wasp_process_card">
                  <div className="bee_wasp_process_number">{index + 1}</div>
                  <h3 className="bee_wasp_process_title">{step.title}</h3>
                  <p className="bee_wasp_process_description">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Benefits & Safety */}
        <section className="bee_wasp_benefits">
          <div className="bee_wasp_container">
            <div className="bee_wasp_benefits_grid">
              <div>
                <h2 className="bee_wasp_section_title">
                  Benefits of Our Service
                </h2>
                <div className="bee_wasp_list">
                  {benefits.map((benefit, index) => (
                    <div key={index} className="bee_wasp_list_item">
                      <CheckCircle size={24} />
                      <span>{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <h2 className="bee_wasp_section_title">Safety Information</h2>
                <div className="bee_wasp_list">
                  {safetyPoints.map((point, index) => (
                    <div key={index} className="bee_wasp_list_item">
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
        <section className="bee_wasp_pricing">
          <div className="bee_wasp_container">
            <div className="bee_wasp_section_header">
              <h2 className="bee_wasp_section_title">Estimated Pricing</h2>
              <p className="bee_wasp_section_subtitle">
                Competitive rates for safe removal
              </p>
            </div>
            <div className="bee_wasp_pricing_card">
              <div className="bee_wasp_price_grid">
                <div className="bee_wasp_price_item">
                  <div className="bee_wasp_price_label">Bee Removal</div>
                  <div className="bee_wasp_price_value">
                    Starting from PKR 3,500
                  </div>
                  <p className="bee_wasp_price_note">
                    Live relocation included
                  </p>
                </div>
                <div className="bee_wasp_price_item">
                  <div className="bee_wasp_price_label">Wasp Removal</div>
                  <div className="bee_wasp_price_value">
                    Starting from PKR 4,000
                  </div>
                  <p className="bee_wasp_price_note">
                    Nest elimination guarantee
                  </p>
                </div>
              </div>
              <div className="bee_wasp_price_includes">
                <h4>Service Includes:</h4>
                <div className="bee_wasp_includes_grid">
                  <div className="bee_wasp_include_item">
                    <CheckCircle size={16} />
                    <span>Full property inspection</span>
                  </div>
                  <div className="bee_wasp_include_item">
                    <CheckCircle size={16} />
                    <span>Safe nest removal</span>
                  </div>
                  <div className="bee_wasp_include_item">
                    <CheckCircle size={16} />
                    <span>Entry point sealing</span>
                  </div>
                  <div className="bee_wasp_include_item">
                    <CheckCircle size={16} />
                    <span>30-day warranty</span>
                  </div>
                </div>
              </div>
              <p className="bee_wasp_price_footer">
                *Emergency service available at additional cost. Pricing varies
                by nest location and size
              </p>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="bee_wasp_faq">
          <div className="bee_wasp_container">
            <div className="bee_wasp_section_header">
              <h2 className="bee_wasp_section_title">
                Frequently Asked Questions
              </h2>
            </div>
            <div className="bee_wasp_faq_list">
              {faqs.map((faq, index) => (
                <div key={index} className="bee_wasp_faq_item">
                  <button
                    onClick={() => toggleFaq(index)}
                    className="bee_wasp_faq_question"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`bee_wasp_faq_icon ${openFaq === index ? "rotated" : ""}`}
                    />
                  </button>
                  {openFaq === index && (
                    <div className="bee_wasp_faq_answer">
                      <p>{faq.answer}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bee_wasp_cta">
          <div className="bee_wasp_cta_container">
            <h2 className="bee_wasp_cta_title">Emergency Bee/Wasp Problem?</h2>
            <p className="bee_wasp_cta_subtitle">
              Get professional help immediately. Same-day service available for
              urgent cases.
            </p>
            <div className="bee_wasp_cta_buttons">
              <button
                onClick={handleBookService}
                className="bee_wasp_cta_btn bee_wasp_cta_btn_primary"
              >
                Book This Service
              </button>
              <button
                onClick={() => alert("Emergency hotline: +92 300 1234567")}
                className="bee_wasp_cta_btn bee_wasp_cta_btn_secondary"
              >
                Emergency Hotline
              </button>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export { BeeWaspRemoval };
