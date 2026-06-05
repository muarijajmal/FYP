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
  Droplet,
  Wind,
  Home,
  Calendar,
} from "lucide-react";
import { useState } from "react";
import "./MosquitoControl.css";

const MosquitoControl = () => {
  const [openFaq, setOpenFaq] = useState(null);

  const processSteps = [
    {
      title: "Property Assessment",
      description: "Identify breeding sites and mosquito-prone areas",
    },
    {
      title: "Source Reduction",
      description: "Eliminate standing water and breeding grounds",
    },
    {
      title: "Treatment Application",
      description: "Apply larvicides and adulticides in targeted areas",
    },
    {
      title: "Ongoing Prevention",
      description: "Monthly treatments during mosquito season",
    },
  ];

  const benefits = [
    "Protection from mosquito-borne diseases",
    "Indoor and outdoor treatment",
    "Family and pet-safe solutions",
    "Seasonal treatment packages",
    "Odorless spray options",
    "60-day protection guarantee",
  ];

  const safetyPoints = [
    "WHO-approved insecticides",
    "Eco-friendly formulations",
    "Safe for outdoor use",
    "No harmful residue",
    "Pet-friendly treatments",
    "Professional application techniques",
  ];

  const faqs = [
    {
      question: "When is mosquito season?",
      answer:
        "In Pakistan, mosquito season typically runs from April to November, with peak activity during monsoon months. We recommend starting treatment in early spring for best protection.",
    },
    {
      question: "How long does the treatment last?",
      answer:
        "Our mosquito control treatment provides protection for 30-60 days. We offer monthly service plans during mosquito season for continuous protection.",
    },
    {
      question: "Is it safe for my garden and plants?",
      answer:
        "Yes, we use plant-safe formulations that won't harm your garden, flowers, or vegetables. We can treat your yard without damaging your landscaping.",
    },
    {
      question: "Will it eliminate all mosquitoes?",
      answer:
        "While we significantly reduce mosquito populations by 70-90%, complete elimination is challenging due to mobile nature of mosquitoes. Regular treatments provide best results.",
    },
    {
      question: "Do I need to stay indoors during treatment?",
      answer:
        "For outdoor treatment, you can stay indoors during application and return after 30 minutes. Indoor treatments require 2-3 hours before re-entering treated areas.",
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
      <div className="mosquito_control">
        {/* Hero Section */}
        <section className="mosquito_hero">
          <div className="mosquito_hero_container">
            <Link to="/services/fumigationpage" className="mosquito_back_btn">
              <ArrowLeft size={20} />
              Back to Services
            </Link>
            <div className="mosquito_hero_content">
              <div className="mosquito_hero_icon">
                <Bug size={40} />
              </div>
              <h1 className="mosquito_hero_title">Mosquito Control Services</h1>
            </div>
            <p className="mosquito_hero_subtitle">
              Comprehensive mosquito control for indoor and outdoor areas.
              Protect your family from mosquito-borne diseases.
            </p>
          </div>
        </section>

        {/* Service Description */}
        <section className="mosquito_description">
          <div className="mosquito_container">
            <div className="mosquito_description_grid">
              <div className="mosquito_description_content">
                <h2 className="mosquito_section_title">
                  Complete Mosquito Protection
                </h2>
                <p className="mosquito_description_text">
                  Mosquitoes aren't just annoying—they transmit serious diseases
                  like dengue, malaria, and chikungunya. Our professional
                  mosquito control service targets both larvae and adult
                  mosquitoes for maximum protection.
                </p>
                <p className="mosquito_description_text">
                  We use integrated pest management combining source reduction,
                  larvicides, and safe adulticides. Our treatments are effective
                  indoors and outdoors, protecting your entire property
                  throughout mosquito season.
                </p>
                <div className="mosquito_features">
                  <div className="mosquito_feature">
                    <Shield size={20} />
                    <span>60-Day Protection</span>
                  </div>
                  <div className="mosquito_feature">
                    <Award size={20} />
                    <span>WHO-Approved</span>
                  </div>
                  <div className="mosquito_feature">
                    <Clock size={20} />
                    <span>Monthly Plans</span>
                  </div>
                </div>
              </div>
              <div className="mosquito_description_image">
                <Bug size={256} className="mosquito_image_icon" />
              </div>
            </div>
          </div>
        </section>

        {/* Treatment Process */}
        <section className="mosquito_process">
          <div className="mosquito_container">
            <div className="mosquito_section_header">
              <h2 className="mosquito_section_title">Our Treatment Process</h2>
              <p className="mosquito_section_subtitle">
                Systematic mosquito control approach
              </p>
            </div>
            <div className="mosquito_process_grid">
              {processSteps.map((step, index) => (
                <div key={index} className="mosquito_process_card">
                  <div className="mosquito_process_number">{index + 1}</div>
                  <h3 className="mosquito_process_title">{step.title}</h3>
                  <p className="mosquito_process_description">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Benefits & Safety */}
        <section className="mosquito_benefits">
          <div className="mosquito_container">
            <div className="mosquito_benefits_grid">
              <div>
                <h2 className="mosquito_section_title">
                  Benefits of Our Service
                </h2>
                <div className="mosquito_list">
                  {benefits.map((benefit, index) => (
                    <div key={index} className="mosquito_list_item">
                      <CheckCircle size={24} />
                      <span>{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <h2 className="mosquito_section_title">Safety Information</h2>
                <div className="mosquito_list">
                  {safetyPoints.map((point, index) => (
                    <div key={index} className="mosquito_list_item">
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
        <section className="mosquito_pricing">
          <div className="mosquito_container">
            <div className="mosquito_section_header">
              <h2 className="mosquito_section_title">Estimated Pricing</h2>
              <p className="mosquito_section_subtitle">
                Affordable mosquito control solutions
              </p>
            </div>
            <div className="mosquito_pricing_card">
              <div className="mosquito_price">Starting from PKR 3,000</div>
              <p className="mosquito_price_subtitle">Per treatment session</p>
              <div className="mosquito_price_grid">
                <div className="mosquito_price_item">
                  <CheckCircle size={20} />
                  <span>Indoor & outdoor treatment</span>
                </div>
                <div className="mosquito_price_item">
                  <CheckCircle size={20} />
                  <span>Breeding site elimination</span>
                </div>
                <div className="mosquito_price_item">
                  <CheckCircle size={20} />
                  <span>Safe for gardens & plants</span>
                </div>
                <div className="mosquito_price_item">
                  <CheckCircle size={20} />
                  <span>60-day protection</span>
                </div>
              </div>
              <p className="mosquito_price_note">
                *Seasonal packages available. Contact for customized pricing
              </p>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="mosquito_faq">
          <div className="mosquito_container">
            <div className="mosquito_section_header">
              <h2 className="mosquito_section_title">
                Frequently Asked Questions
              </h2>
            </div>
            <div className="mosquito_faq_list">
              {faqs.map((faq, index) => (
                <div key={index} className="mosquito_faq_item">
                  <button
                    onClick={() => toggleFaq(index)}
                    className="mosquito_faq_question"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`mosquito_faq_icon ${openFaq === index ? "rotated" : ""}`}
                    />
                  </button>
                  {openFaq === index && (
                    <div className="mosquito_faq_answer">
                      <p>{faq.answer}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="mosquito_cta">
          <div className="mosquito_cta_container">
            <h2 className="mosquito_cta_title">Enjoy Mosquito-Free Living</h2>
            <p className="mosquito_cta_subtitle">
              Protect your family from mosquito-borne diseases with our
              professional service.
            </p>
            <button onClick={handleBookService} className="mosquito_cta_btn">
              Book This Service
            </button>
          </div>
        </section>
      </div>
    </>
  );
};

export { MosquitoControl };
