import React, { useState } from "react";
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
  Search,
  Zap,
  Repeat,
} from "lucide-react";
import "./TermiteTreatment.css";

const TermiteTreatment = () => {
  const [openFaq, setOpenFaq] = useState(null);

  const processSteps = [
    {
      title: "Comprehensive Inspection",
      description:
        "Detailed termite inspection using advanced detection tools to identify infested areas",
    },
    {
      title: "Treatment Strategy",
      description:
        "Customized plan using liquid barriers, baiting systems, or fumigation based on severity",
    },
    {
      title: "Professional Application",
      description:
        "Expert application of termiticides and installation of monitoring stations",
    },
    {
      title: "Ongoing Monitoring",
      description:
        "Regular inspections and maintenance to prevent future infestations",
    },
  ];

  const benefits = [
    "Protect your property investment",
    "Advanced termite detection technology",
    "Long-term prevention solutions",
    "Structural damage assessment",
    "Eco-friendly treatment options",
    "180-day service warranty",
  ];

  const safetyPoints = [
    "Non-toxic baiting systems available",
    "Safe for indoor and outdoor use",
    "Minimal disruption to daily activities",
    "Licensed termite specialists",
    "Compliance with safety standards",
    "Full property protection plan",
  ];

  const faqs = [
    {
      question: "How do I know if I have termites?",
      answer:
        "Common signs include hollow-sounding wood, discarded wings, mud tubes on walls, and visible damage to wooden structures. Our inspection will provide a definitive assessment.",
    },
    {
      question: "How long does termite treatment last?",
      answer:
        "Our treatments provide protection for 5-10 years depending on the method used. Regular monitoring and maintenance can extend this protection indefinitely.",
    },
    {
      question: "Is termite treatment safe for my home?",
      answer:
        "Yes, we use EPA-approved termiticides that are safe when applied by professionals. Modern treatments are highly targeted and pose minimal risk to occupants.",
    },
    {
      question: "How much does termite treatment cost?",
      answer:
        "Costs vary based on property size and infestation severity. We offer free inspections and provide detailed quotes before any work begins.",
    },
    {
      question: "Can termites come back after treatment?",
      answer:
        "Our comprehensive treatment and monitoring system significantly reduces the risk. Our 180-day warranty covers any re-infestation during that period.",
    },
  ];

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const navigate = useNavigate()

  const handleBookService = () => {
   navigate("/services/fumigation/booking")
  };
  return (
    <>
      <div className="termite_treatment">
        {/* Hero Section */}
        <section className="termite_hero">
          <div className="termite_hero_container">
            <Link to="/services/fumigationpage" className="termite_back_btn">
              <ArrowLeft size={20} />
              Back to Services
            </Link>
            <div className="termite_hero_content">
              <div className="termite_hero_icon">
                <Bug size={40} />
              </div>
              <h1 className="termite_hero_title">Termite Treatment Services</h1>
            </div>
            <p className="termite_hero_subtitle">
              Advanced termite detection and elimination to protect your
              property from costly structural damage. Guaranteed long-term
              protection.
            </p>
          </div>
        </section>

        {/* Service Description */}
        <section className="termite_description">
          <div className="termite_container">
            <div className="termite_description_grid">
              <div className="termite_description_content">
                <h2 className="termite_section_title">
                  Protect Your Property from Termites
                </h2>
                <p className="termite_description_text">
                  Termites cause billions in property damage annually. These
                  silent destroyers can compromise your home's structural
                  integrity before you even notice them. Our professional
                  termite treatment service uses cutting-edge technology to
                  detect and eliminate termites completely.
                </p>
                <p className="termite_description_text">
                  We offer multiple treatment options including liquid
                  termiticides, baiting systems, and fumigation. Our certified
                  specialists will assess your situation and recommend the most
                  effective solution with long-term protection.
                </p>
                <div className="termite_features">
                  <div className="termite_feature">
                    <Shield size={20} />
                    <span>180-Day Warranty</span>
                  </div>
                  <div className="termite_feature">
                    <Award size={20} />
                    <span>Licensed Specialists</span>
                  </div>
                  <div className="termite_feature">
                    <Clock size={20} />
                    <span>Free Inspection</span>
                  </div>
                </div>
              </div>
              <div className="termite_description_image">
                <Bug size={256} className="termite_image_icon" />
              </div>
            </div>
          </div>
        </section>

        {/* Treatment Process */}
        <section className="termite_process">
          <div className="termite_container">
            <div className="termite_section_header">
              <h2 className="termite_section_title">Our Treatment Process</h2>
              <p className="termite_section_subtitle">
                Comprehensive 4-step approach to termite elimination
              </p>
            </div>
            <div className="termite_process_grid">
              {processSteps.map((step, index) => (
                <div key={index} className="termite_process_card">
                  <div className="termite_process_number">{index + 1}</div>
                  <h3 className="termite_process_title">{step.title}</h3>
                  <p className="termite_process_description">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Benefits & Safety */}
        <section className="termite_benefits">
          <div className="termite_container">
            <div className="termite_benefits_grid">
              <div>
                <h2 className="termite_section_title">
                  Benefits of Our Service
                </h2>
                <div className="termite_list">
                  {benefits.map((benefit, index) => (
                    <div key={index} className="termite_list_item">
                      <CheckCircle size={24} />
                      <span>{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <h2 className="termite_section_title">Safety Information</h2>
                <div className="termite_list">
                  {safetyPoints.map((point, index) => (
                    <div key={index} className="termite_list_item">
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
        <section className="termite_pricing">
          <div className="termite_container">
            <div className="termite_section_header">
              <h2 className="termite_section_title">Estimated Pricing</h2>
              <p className="termite_section_subtitle">
                Competitive rates with comprehensive coverage
              </p>
            </div>
            <div className="termite_pricing_card">
              <div className="termite_price">Starting from PKR 5,500</div>
              <p className="termite_price_subtitle">
                For comprehensive termite treatment
              </p>
              <div className="termite_price_grid">
                <div className="termite_price_item">
                  <CheckCircle size={20} />
                  <span>Free property inspection</span>
                </div>
                <div className="termite_price_item">
                  <CheckCircle size={20} />
                  <span>Advanced detection technology</span>
                </div>
                <div className="termite_price_item">
                  <CheckCircle size={20} />
                  <span>Complete treatment application</span>
                </div>
                <div className="termite_price_item">
                  <CheckCircle size={20} />
                  <span>180-day service warranty</span>
                </div>
              </div>
              <p className="termite_price_note">
                *Pricing varies based on property size, treatment method, and
                infestation level
              </p>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="termite_faq">
          <div className="termite_container">
            <div className="termite_section_header">
              <h2 className="termite_section_title">
                Frequently Asked Questions
              </h2>
            </div>
            <div className="termite_faq_list">
              {faqs.map((faq, index) => (
                <div key={index} className="termite_faq_item">
                  <button
                    onClick={() => toggleFaq(index)}
                    className="termite_faq_question"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`termite_faq_icon ${openFaq === index ? "rotated" : ""}`}
                    />
                  </button>
                  {openFaq === index && (
                    <div className="termite_faq_answer">
                      <p>{faq.answer}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="termite_cta">
          <div className="termite_cta_container">
            <h2 className="termite_cta_title">
              Protect Your Home from Termites
            </h2>
            <p className="termite_cta_subtitle">
              Don't let termites destroy your property. Book a free inspection
              today.
            </p>
            <button onClick={handleBookService} className="termite_cta_btn">
              Book This Service
            </button>
          </div>
        </section>
      </div>
    </>
  );
};

export { TermiteTreatment };
