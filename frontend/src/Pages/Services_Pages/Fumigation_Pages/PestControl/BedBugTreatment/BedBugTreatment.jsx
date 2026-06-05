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
  Thermometer,
  Bed,
  SprayCan,
  Home,
} from "lucide-react";
import { useState } from "react";
import "./BedBugTreatment.css";

const BedBugTreatment = () => {
  const [openFaq, setOpenFaq] = useState(null);

  const processSteps = [
    {
      title: "Detailed Inspection",
      description:
        "Thorough examination of mattresses, furniture, and hiding spots",
    },
    {
      title: "Heat or Chemical Treatment",
      description:
        "Choose between eco-friendly heat treatment or chemical application",
    },
    {
      title: "Mattress & Furniture Treatment",
      description:
        "Specialized treatment for beds, sofas, and upholstered items",
    },
    {
      title: "Prevention & Follow-up",
      description: "Protective encasements and scheduled follow-up inspections",
    },
  ];

  const benefits = [
    "Complete bed bug elimination",
    "Heat treatment option available",
    "Mattress encasement included",
    "Safe for bedroom use",
    "Certified bed bug specialists",
    "90-day service warranty",
  ];

  const safetyPoints = [
    "Non-toxic heat treatment option",
    "Child and pet-safe chemicals",
    "Odorless treatment methods",
    "Same-day availability",
    "Discrete service",
    "Professional sanitization",
  ];

  const faqs = [
    {
      question: "How did I get bed bugs?",
      answer:
        "Bed bugs are excellent hitchhikers. They can enter your home through luggage, used furniture, visitors, or clothing. They're not a sign of poor hygiene—even five-star hotels can have them.",
    },
    {
      question: "What is heat treatment?",
      answer:
        "Heat treatment raises room temperature to 120-135°F, which kills bed bugs and eggs instantly. It's chemical-free, eco-friendly, and often completes in one day.",
    },
    {
      question: "Do I need to throw away my mattress?",
      answer:
        "No! Our treatment eliminates bed bugs without needing to discard mattresses or furniture. We provide protective encasements for added security.",
    },
    {
      question: "How many treatments are needed?",
      answer:
        "Most infestations require 2-3 treatments spaced 2 weeks apart. Heat treatment often requires only one session. We'll assess your specific situation.",
    },
    {
      question: "How can I prevent bed bugs?",
      answer:
        "Inspect secondhand items, use protective mattress covers, check hotel rooms when traveling, and schedule regular professional inspections.",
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
      <div className="bedbug_treatment">
        {/* Hero Section */}
        <section className="bedbug_hero">
          <div className="bedbug_hero_container">
            <Link to="/services/fumigationpage" className="bedbug_back_btn">
              <ArrowLeft size={20} />
              Back to Services
            </Link>
            <div className="bedbug_hero_content">
              <div className="bedbug_hero_icon">
                <Bug size={40} />
              </div>
              <h1 className="bedbug_hero_title">Bed Bug Treatment Services</h1>
            </div>
            <p className="bedbug_hero_subtitle">
              Complete bed bug elimination using advanced heat or chemical
              treatment. Sleep peacefully again with our guaranteed service.
            </p>
          </div>
        </section>

        {/* Service Description */}
        <section className="bedbug_description">
          <div className="bedbug_container">
            <div className="bedbug_description_grid">
              <div className="bedbug_description_content">
                <h2 className="bedbug_section_title">
                  Eliminate Bed Bugs Completely
                </h2>
                <p className="bedbug_description_text">
                  Bed bugs are persistent pests that feed on human blood and can
                  cause sleepless nights, itchy bites, and anxiety. Our
                  specialized treatment eliminates all life stages—from eggs to
                  adults.
                </p>
                <p className="bedbug_description_text">
                  We offer both chemical and heat treatment options. Heat
                  treatment is chemical-free and kills bed bugs instantly, while
                  our chemical treatments use EPA-approved products that are
                  safe for bedrooms.
                </p>
                <div className="bedbug_features">
                  <div className="bedbug_feature">
                    <Shield size={20} />
                    <span>90-Day Warranty</span>
                  </div>
                  <div className="bedbug_feature">
                    <Award size={20} />
                    <span>Certified Specialists</span>
                  </div>
                  <div className="bedbug_feature">
                    <Clock size={20} />
                    <span>Same-Day Service</span>
                  </div>
                </div>
              </div>
              <div className="bedbug_description_image">
                <Bug size={256} className="bedbug_image_icon" />
              </div>
            </div>
          </div>
        </section>

        {/* Treatment Process */}
        <section className="bedbug_process">
          <div className="bedbug_container">
            <div className="bedbug_section_header">
              <h2 className="bedbug_section_title">Our Treatment Process</h2>
              <p className="bedbug_section_subtitle">
                Comprehensive bed bug elimination
              </p>
            </div>
            <div className="bedbug_process_grid">
              {processSteps.map((step, index) => (
                <div key={index} className="bedbug_process_card">
                  <div className="bedbug_process_number">{index + 1}</div>
                  <h3 className="bedbug_process_title">{step.title}</h3>
                  <p className="bedbug_process_description">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Benefits & Safety */}
        <section className="bedbug_benefits">
          <div className="bedbug_container">
            <div className="bedbug_benefits_grid">
              <div>
                <h2 className="bedbug_section_title">
                  Benefits of Our Service
                </h2>
                <div className="bedbug_list">
                  {benefits.map((benefit, index) => (
                    <div key={index} className="bedbug_list_item">
                      <CheckCircle size={24} />
                      <span>{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <h2 className="bedbug_section_title">Safety Information</h2>
                <div className="bedbug_list">
                  {safetyPoints.map((point, index) => (
                    <div key={index} className="bedbug_list_item">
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
        <section className="bedbug_pricing">
          <div className="bedbug_container">
            <div className="bedbug_section_header">
              <h2 className="bedbug_section_title">Estimated Pricing</h2>
              <p className="bedbug_section_subtitle">
                Competitive rates for complete bed bug treatment
              </p>
            </div>
            <div className="bedbug_pricing_card">
              <div className="bedbug_price">Starting from PKR 4,500</div>
              <p className="bedbug_price_subtitle">
                For comprehensive bed bug treatment
              </p>
              <div className="bedbug_price_grid">
                <div className="bedbug_price_item">
                  <CheckCircle size={20} />
                  <span>Complete inspection</span>
                </div>
                <div className="bedbug_price_item">
                  <CheckCircle size={20} />
                  <span>Treatment application</span>
                </div>
                <div className="bedbug_price_item">
                  <CheckCircle size={20} />
                  <span>Mattress encasements</span>
                </div>
                <div className="bedbug_price_item">
                  <CheckCircle size={20} />
                  <span>90-day warranty</span>
                </div>
              </div>
              <p className="bedbug_price_note">
                *Heat treatment available at additional cost. Pricing varies by
                property size
              </p>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="bedbug_faq">
          <div className="bedbug_container">
            <div className="bedbug_section_header">
              <h2 className="bedbug_section_title">
                Frequently Asked Questions
              </h2>
            </div>
            <div className="bedbug_faq_list">
              {faqs.map((faq, index) => (
                <div key={index} className="bedbug_faq_item">
                  <button
                    onClick={() => toggleFaq(index)}
                    className="bedbug_faq_question"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`bedbug_faq_icon ${openFaq === index ? "rotated" : ""}`}
                    />
                  </button>
                  {openFaq === index && (
                    <div className="bedbug_faq_answer">
                      <p>{faq.answer}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bedbug_cta">
          <div className="bedbug_cta_container">
            <h2 className="bedbug_cta_title">Sleep Peacefully Again</h2>
            <p className="bedbug_cta_subtitle">
              Eliminate bed bugs completely with our professional treatment
              service.
            </p>
            <button onClick={handleBookService} className="bedbug_cta_btn">
              Book This Service
            </button>
          </div>
        </section>
      </div>
    </>
  );
};

export { BedBugTreatment };
