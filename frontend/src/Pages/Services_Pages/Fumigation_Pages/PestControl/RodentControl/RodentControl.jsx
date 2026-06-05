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
  RefreshCw,
} from "lucide-react";
import { useState } from "react";
import "./RodentControl.css";

const RodentControl = () => {
  const [openFaq, setOpenFaq] = useState(null);

  const processSteps = [
    {
      title: "Site Survey",
      description:
        "Identify rodent entry points, nesting areas, and activity levels",
    },
    {
      title: "Exclusion Plan",
      description: "Seal entry points and implement rodent-proofing measures",
    },
    {
      title: "Trapping & Baiting",
      description: "Strategic placement of traps and bait stations",
    },
    {
      title: "Sanitation & Prevention",
      description: "Clean affected areas and implement prevention strategies",
    },
  ];

  const benefits = [
    "Humane rodent removal methods",
    "Complete property rodent-proofing",
    "Disease prevention and sanitation",
    "Safe for children and pets",
    "Expert wildlife handlers",
    "60-day service warranty",
  ];

  const safetyPoints = [
    "Child-resistant bait stations",
    "Pet-safe treatment options",
    "Humane trapping methods",
    "Professional disposal services",
    "Sanitization of affected areas",
    "Preventive consultation included",
  ];

  const faqs = [
    {
      question: "How do rodents enter homes?",
      answer:
        "Rodents can squeeze through openings as small as a quarter. Common entry points include gaps around pipes, vents, doors, windows, and foundation cracks. Our inspection identifies all potential entry points.",
    },
    {
      question: "Are the methods humane?",
      answer:
        "Yes, we offer humane trapping options. We prioritize ethical treatment while ensuring effective removal. All methods comply with wildlife protection regulations.",
    },
    {
      question: "Will they come back?",
      answer:
        "Our comprehensive approach includes sealing entry points and implementing prevention measures. With proper exclusion and sanitation, re-infestation is highly unlikely.",
    },
    {
      question: "How long does treatment take?",
      answer:
        "Initial treatment takes 2-3 hours. Complete elimination typically occurs within 1-2 weeks with follow-up visits to ensure all rodents are removed.",
    },
    {
      question: "Is it safe with pets at home?",
      answer:
        "Yes, we use pet-safe methods. Bait stations are tamper-resistant and designed to prevent access by non-target animals. We'll advise on specific precautions during treatment.",
    },
  ];

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const navigate = useNavigate()

  const handleBookService = () => {
    navigate("/fumigation/booking")
  };

  return (
    <>
      <div className="rodent_control">
        {/* Hero Section */}
        <section className="rodent_hero">
          <div className="rodent_hero_container">
            <Link to="/services/fumigationpage" className="rodent_back_btn">
              <ArrowLeft size={20} />
              Back to Services
            </Link>
            <div className="rodent_hero_content">
              <div className="rodent_hero_icon">
                <Bug size={40} />
              </div>
              <h1 className="rodent_hero_title">Rodent Control Services</h1>
            </div>
            <p className="rodent_hero_subtitle">
              Safe and humane rodent removal with complete property protection.
              Expert solutions for mice, rats, and other rodents.
            </p>
          </div>
        </section>

        {/* Service Description */}
        <section className="rodent_description">
          <div className="rodent_container">
            <div className="rodent_description_grid">
              <div className="rodent_description_content">
                <h2 className="rodent_section_title">
                  Complete Rodent Elimination
                </h2>
                <p className="rodent_description_text">
                  Rodents pose serious health risks and can cause significant
                  property damage. Our professional rodent control service
                  combines exclusion, trapping, and prevention for lasting
                  results.
                </p>
                <p className="rodent_description_text">
                  We use integrated pest management techniques that are
                  effective yet humane. Our certified technicians will eliminate
                  current infestations and rodent-proof your property to prevent
                  future problems.
                </p>
                <div className="rodent_features">
                  <div className="rodent_feature">
                    <Shield size={20} />
                    <span>60-Day Warranty</span>
                  </div>
                  <div className="rodent_feature">
                    <Award size={20} />
                    <span>Wildlife Experts</span>
                  </div>
                  <div className="rodent_feature">
                    <Clock size={20} />
                    <span>Quick Response</span>
                  </div>
                </div>
              </div>
              <div className="rodent_description_image">
                <Bug size={256} className="rodent_image_icon" />
              </div>
            </div>
          </div>
        </section>

        {/* Treatment Process */}
        <section className="rodent_process">
          <div className="rodent_container">
            <div className="rodent_section_header">
              <h2 className="rodent_section_title">Our Treatment Process</h2>
              <p className="rodent_section_subtitle">
                Systematic approach to rodent elimination
              </p>
            </div>
            <div className="rodent_process_grid">
              {processSteps.map((step, index) => (
                <div key={index} className="rodent_process_card">
                  <div className="rodent_process_number">{index + 1}</div>
                  <h3 className="rodent_process_title">{step.title}</h3>
                  <p className="rodent_process_description">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Benefits & Safety */}
        <section className="rodent_benefits">
          <div className="rodent_container">
            <div className="rodent_benefits_grid">
              <div>
                <h2 className="rodent_section_title">
                  Benefits of Our Service
                </h2>
                <div className="rodent_list">
                  {benefits.map((benefit, index) => (
                    <div key={index} className="rodent_list_item">
                      <CheckCircle size={24} />
                      <span>{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <h2 className="rodent_section_title">Safety Information</h2>
                <div className="rodent_list">
                  {safetyPoints.map((point, index) => (
                    <div key={index} className="rodent_list_item">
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
        <section className="rodent_pricing">
          <div className="rodent_container">
            <div className="rodent_section_header">
              <h2 className="rodent_section_title">Estimated Pricing</h2>
              <p className="rodent_section_subtitle">
                Affordable and transparent pricing
              </p>
            </div>
            <div className="rodent_pricing_card">
              <div className="rodent_price">Starting from PKR 4,000</div>
              <p className="rodent_price_subtitle">
                For complete rodent control service
              </p>
              <div className="rodent_price_grid">
                <div className="rodent_price_item">
                  <CheckCircle size={20} />
                  <span>Property inspection & survey</span>
                </div>
                <div className="rodent_price_item">
                  <CheckCircle size={20} />
                  <span>Trapping & exclusion</span>
                </div>
                <div className="rodent_price_item">
                  <CheckCircle size={20} />
                  <span>Follow-up visits</span>
                </div>
                <div className="rodent_price_item">
                  <CheckCircle size={20} />
                  <span>60-day warranty</span>
                </div>
              </div>
              <p className="rodent_price_note">
                *Final pricing depends on property size and infestation severity
              </p>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="rodent_faq">
          <div className="rodent_container">
            <div className="rodent_section_header">
              <h2 className="rodent_section_title">
                Frequently Asked Questions
              </h2>
            </div>
            <div className="rodent_faq_list">
              {faqs.map((faq, index) => (
                <div key={index} className="rodent_faq_item">
                  <button
                    onClick={() => toggleFaq(index)}
                    className="rodent_faq_question"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`rodent_faq_icon ${openFaq === index ? "rotated" : ""}`}
                    />
                  </button>
                  {openFaq === index && (
                    <div className="rodent_faq_answer">
                      <p>{faq.answer}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="rodent_cta">
          <div className="rodent_cta_container">
            <h2 className="rodent_cta_title">Get Rid of Rodents Today</h2>
            <p className="rodent_cta_subtitle">
              Professional, humane rodent control with guaranteed results.
            </p>
            <button onClick={handleBookService} className="rodent_cta_btn">
              Book This Service
            </button>
          </div>
        </section>
      </div>
    </>
  );
};

export { RodentControl };
