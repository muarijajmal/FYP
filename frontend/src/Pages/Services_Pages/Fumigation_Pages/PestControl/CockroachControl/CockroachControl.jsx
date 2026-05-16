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
  Calendar,
  Phone,
  Mail,
  MapPin,
  Star,
} from "lucide-react";
import { useState } from "react";
import "./CockroachControl.css";

const CockroachControl = () => {
  const navigate = useNavigate();
  const [openFaq, setOpenFaq] = useState(null);

  const processSteps = [
    {
      title: "Inspection & Assessment",
      description:
        "Thorough inspection to identify cockroach species, entry points, and infestation severity",
    },
    {
      title: "Customized Treatment Plan",
      description:
        "Develop targeted treatment strategy based on your specific situation",
    },
    {
      title: "Professional Treatment",
      description:
        "Apply eco-friendly gel baits, sprays, and dusts in targeted areas",
    },
    {
      title: "Follow-up & Prevention",
      description:
        "Scheduled follow-ups and preventive measures to ensure long-term results",
    },
  ];

  const benefits = [
    "Elimination of disease-carrying pests",
    "Safe for children and pets",
    "Long-lasting protection",
    "Eco-friendly treatment methods",
    "Professional certified technicians",
    "90-day service warranty",
  ];

  const safetyPoints = [
    "EPA-approved pesticides only",
    "Pet and child-safe formulations",
    "Minimal odor treatments",
    "No need to vacate premises",
    "Professional safety equipment used",
    "Detailed safety briefing provided",
  ];

  const faqs = [
    {
      question: "How long does the treatment take?",
      answer:
        "Cockroach control treatment typically takes 1-2 hours depending on the property size and infestation level. Our technicians work efficiently while ensuring thorough coverage.",
    },
    {
      question: "When will I see results?",
      answer:
        "You'll notice a significant reduction in cockroach activity within 24-48 hours. Complete elimination typically occurs within 7-14 days as the treatment reaches all hiding spots.",
    },
    {
      question: "Is the treatment safe for my family?",
      answer:
        "Yes, absolutely. We use EPA-approved, family-safe products. While the treatment is being applied, we recommend keeping pets and children away from treated areas for 2-3 hours.",
    },
    {
      question: "Do I need to prepare my home?",
      answer:
        "Minimal preparation is needed. We recommend cleaning kitchen surfaces, storing food items, and providing access to areas where cockroaches have been spotted. Our team will guide you through the process.",
    },
    {
      question: "What's included in the warranty?",
      answer:
        "Our 90-day warranty includes free follow-up treatments if cockroaches return. We also provide preventive advice and inspection during this period.",
    },
  ];

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const handleBookService = () => {
    navigate("/services/fumigation/booking");
    alert("Happy booking");
  };
  return (
    <>
      <div className="cockroach_control">
        {/* Hero Section */}
        <section className="cockroach_hero">
          <div className="cockroach_hero_container">
            <Link to="/services/fumigationPage" className="cockroach_back_btn">
              <ArrowLeft size={20} />
              Back to Services
            </Link>
            <div className="cockroach_hero_content">
              <div className="cockroach_hero_icon">
                <Bug size={40} />
              </div>
              <h1 className="cockroach_hero_title">
                Cockroach Control Services
              </h1>
            </div>
            <p className="cockroach_hero_subtitle">
              Professional cockroach elimination and prevention with guaranteed
              results. Safe, effective treatment by certified pest control
              experts.
            </p>
          </div>
        </section>

        {/* Service Description */}
        <section className="cockroach_description">
          <div className="cockroach_container">
            <div className="cockroach_description_grid">
              <div className="cockroach_description_content">
                <h2 className="cockroach_section_title">
                  Complete Cockroach Elimination
                </h2>
                <p className="cockroach_description_text">
                  Cockroaches are more than just a nuisance—they carry diseases,
                  contaminate food, and multiply rapidly. Our professional
                  cockroach control service eliminates current infestations and
                  prevents future problems.
                </p>
                <p className="cockroach_description_text">
                  Using advanced gel baits, targeted sprays, and proven
                  treatment methods, we target cockroaches at their source. Our
                  eco-friendly approach is safe for your family and pets while
                  being deadly effective against all cockroach species.
                </p>
                <div className="cockroach_features">
                  <div className="cockroach_feature">
                    <Shield size={20} />
                    <span>90-Day Warranty</span>
                  </div>
                  <div className="cockroach_feature">
                    <Award size={20} />
                    <span>Certified Experts</span>
                  </div>
                  <div className="cockroach_feature">
                    <Clock size={20} />
                    <span>Same-Day Service</span>
                  </div>
                </div>
              </div>
              <div className="cockroach_description_image">
                <Bug size={256} className="cockroach_image_icon" />
              </div>
            </div>
          </div>
        </section>

        {/* Treatment Process */}
        <section className="cockroach_process">
          <div className="cockroach_container">
            <div className="cockroach_section_header">
              <h2 className="cockroach_section_title">Our Treatment Process</h2>
              <p className="cockroach_section_subtitle">
                A systematic 4-step approach to complete cockroach elimination
              </p>
            </div>
            <div className="cockroach_process_grid">
              {processSteps.map((step, index) => (
                <div key={index} className="cockroach_process_card">
                  <div className="cockroach_process_number">{index + 1}</div>
                  <h3 className="cockroach_process_title">{step.title}</h3>
                  <p className="cockroach_process_description">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Benefits & Safety */}
        <section className="cockroach_benefits">
          <div className="cockroach_container">
            <div className="cockroach_benefits_grid">
              <div>
                <h2 className="cockroach_section_title">
                  Benefits of Our Service
                </h2>
                <div className="cockroach_list">
                  {benefits.map((benefit, index) => (
                    <div key={index} className="cockroach_list_item">
                      <CheckCircle size={24} />
                      <span>{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <h2 className="cockroach_section_title">Safety Information</h2>
                <div className="cockroach_list">
                  {safetyPoints.map((point, index) => (
                    <div key={index} className="cockroach_list_item">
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
        <section className="cockroach_pricing">
          <div className="cockroach_container">
            <div className="cockroach_section_header">
              <h2 className="cockroach_section_title">Transparent Pricing</h2>
              <p className="cockroach_section_subtitle">
                Affordable rates with no hidden charges
              </p>
            </div>
            <div className="cockroach_pricing_card">
              <div className="cockroach_price">Starting from PKR 2,500</div>
              <p className="cockroach_price_subtitle">
                For standard residential treatment
              </p>
              <div className="cockroach_price_grid">
                <div className="cockroach_price_item">
                  <CheckCircle size={20} />
                  <span>Complete property inspection</span>
                </div>
                <div className="cockroach_price_item">
                  <CheckCircle size={20} />
                  <span>Targeted treatment application</span>
                </div>
                <div className="cockroach_price_item">
                  <CheckCircle size={20} />
                  <span>1 follow-up visit included</span>
                </div>
                <div className="cockroach_price_item">
                  <CheckCircle size={20} />
                  <span>90-day service warranty</span>
                </div>
              </div>
              <p className="cockroach_price_note">
                *Final pricing may vary based on property size and infestation
                severity
              </p>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="cockroach_faq">
          <div className="cockroach_container">
            <div className="cockroach_section_header">
              <h2 className="cockroach_section_title">
                Frequently Asked Questions
              </h2>
            </div>
            <div className="cockroach_faq_list">
              {faqs.map((faq, index) => (
                <div key={index} className="cockroach_faq_item">
                  <button
                    onClick={() => toggleFaq(index)}
                    className="cockroach_faq_question"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`cockroach_faq_icon ${openFaq === index ? "rotated" : ""}`}
                    />
                  </button>
                  {openFaq === index && (
                    <div className="cockroach_faq_answer">
                      <p>{faq.answer}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="cockroach_cta">
          <div className="cockroach_cta_container">
            <h2 className="cockroach_cta_title">
              Ready to Eliminate Cockroaches?
            </h2>
            <p className="cockroach_cta_subtitle">
              Book your professional cockroach control service today and enjoy a
              pest-free home.
            </p>
            <button onClick={handleBookService} className="cockroach_cta_btn">
              Book This Service
            </button>
          </div>
        </section>
      </div>
    </>
  );
};

export { CockroachControl };
