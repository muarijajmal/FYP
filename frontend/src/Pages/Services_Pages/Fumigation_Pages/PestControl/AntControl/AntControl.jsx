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
  Droplet,
} from "lucide-react";
import { useState } from "react";
import "./AntControl.css";

const AntControl = () => {
  const [openFaq, setOpenFaq] = useState(null);

  const processSteps = [
    {
      title: "Inspection & Identification",
      description:
        "Identify ant species, locate nests, and assess infestation level",
    },
    {
      title: "Treatment Strategy",
      description: "Customized plan using baits, gels, or barrier treatments",
    },
    {
      title: "Professional Application",
      description: "Targeted application in problem areas and entry points",
    },
    {
      title: "Prevention & Monitoring",
      description: "Seal entry points and schedule follow-up inspections",
    },
  ];

  const benefits = [
    "Complete ant colony elimination",
    "Safe for children and pets",
    "Non-toxic baiting options",
    "Long-lasting protection",
    "Certified pest specialists",
    "60-day service warranty",
  ];

  const safetyPoints = [
    "Child-safe bait stations",
    "Pet-friendly formulations",
    "Odorless treatment options",
    "No staining on surfaces",
    "Eco-friendly products used",
    "Professional application methods",
  ];

  const faqs = [
    {
      question: "How do I know if I have an ant problem?",
      answer:
        "Common signs include seeing live ants in your home, ant trails along walls or countertops, small piles of dirt or debris, and visible ant nests in your yard. Our inspection will provide a complete assessment.",
    },
    {
      question: "What types of ants do you treat?",
      answer:
        "We treat all ant species including sugar ants, carpenter ants, fire ants, pharaoh ants, and odorous house ants. Each species requires a different treatment approach.",
    },
    {
      question: "How long does ant treatment take?",
      answer:
        "Initial treatment typically takes 1-2 hours. You'll see results within 24-48 hours as ants carry bait back to their colony. Complete colony elimination occurs within 7-14 days.",
    },
    {
      question: "Will ants come back after treatment?",
      answer:
        "Our comprehensive treatment eliminates the colony, but new colonies can form. We offer ongoing prevention plans and regular inspections to ensure your home stays ant-free.",
    },
    {
      question: "Is the treatment safe for my kitchen?",
      answer:
        "Yes, we use food-safe products in kitchen areas. Gel baits and baits are placed in child-resistant stations and areas inaccessible to food prep surfaces.",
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
      <div className="ant_control">
        {/* Hero Section */}
        <section className="ant_hero">
          <div className="ant_hero_container">
            <Link to="/services/fumigationpage" className="ant_back_btn">
              <ArrowLeft size={20} />
              Back to Services
            </Link>
            <div className="ant_hero_content">
              <div className="ant_hero_icon">
                <Bug size={40} />
              </div>
              <h1 className="ant_hero_title">Ant Control Services</h1>
            </div>
            <p className="ant_hero_subtitle">
              Professional ant elimination and colony control. Get rid of ants
              permanently with our proven treatment methods.
            </p>
          </div>
        </section>

        {/* Service Description */}
        <section className="ant_description">
          <div className="ant_container">
            <div className="ant_description_grid">
              <div className="ant_description_content">
                <h2 className="ant_section_title">Complete Ant Elimination</h2>
                <p className="ant_description_text">
                  Ants are more than just a nuisance—they contaminate food,
                  damage property, and multiply rapidly. Our professional ant
                  control service targets the entire colony, not just the ants
                  you see, for lasting results.
                </p>
                <p className="ant_description_text">
                  We use advanced baiting systems and barrier treatments that
                  eliminate ants at the source. Our eco-friendly approach is
                  safe for your family and pets while being deadly effective
                  against all ant species.
                </p>
                <div className="ant_features">
                  <div className="ant_feature">
                    <Shield size={20} />
                    <span>60-Day Warranty</span>
                  </div>
                  <div className="ant_feature">
                    <Award size={20} />
                    <span>Certified Specialists</span>
                  </div>
                  <div className="ant_feature">
                    <Clock size={20} />
                    <span>Same-Day Service</span>
                  </div>
                </div>
              </div>
              <div className="ant_description_image">
                <Bug size={256} className="ant_image_icon" />
              </div>
            </div>
          </div>
        </section>

        {/* Treatment Process */}
        <section className="ant_process">
          <div className="ant_container">
            <div className="ant_section_header">
              <h2 className="ant_section_title">Our Treatment Process</h2>
              <p className="ant_section_subtitle">
                Systematic approach to ant colony elimination
              </p>
            </div>
            <div className="ant_process_grid">
              {processSteps.map((step, index) => (
                <div key={index} className="ant_process_card">
                  <div className="ant_process_number">{index + 1}</div>
                  <h3 className="ant_process_title">{step.title}</h3>
                  <p className="ant_process_description">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Benefits & Safety */}
        <section className="ant_benefits">
          <div className="ant_container">
            <div className="ant_benefits_grid">
              <div>
                <h2 className="ant_section_title">Benefits of Our Service</h2>
                <div className="ant_list">
                  {benefits.map((benefit, index) => (
                    <div key={index} className="ant_list_item">
                      <CheckCircle size={24} />
                      <span>{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <h2 className="ant_section_title">Safety Information</h2>
                <div className="ant_list">
                  {safetyPoints.map((point, index) => (
                    <div key={index} className="ant_list_item">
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
        <section className="ant_pricing">
          <div className="ant_container">
            <div className="ant_section_header">
              <h2 className="ant_section_title">Estimated Pricing</h2>
              <p className="ant_section_subtitle">
                Affordable rates for complete ant control
              </p>
            </div>
            <div className="ant_pricing_card">
              <div className="ant_price">Starting from PKR 2,800</div>
              <p className="ant_price_subtitle">For complete ant treatment</p>
              <div className="ant_price_grid">
                <div className="ant_price_item">
                  <CheckCircle size={20} />
                  <span>Complete property inspection</span>
                </div>
                <div className="ant_price_item">
                  <CheckCircle size={20} />
                  <span>Baiting system installation</span>
                </div>
                <div className="ant_price_item">
                  <CheckCircle size={20} />
                  <span>Barrier treatment application</span>
                </div>
                <div className="ant_price_item">
                  <CheckCircle size={20} />
                  <span>60-day warranty</span>
                </div>
              </div>
              <p className="ant_price_note">
                *Final pricing may vary based on property size and infestation
                severity
              </p>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="ant_faq">
          <div className="ant_container">
            <div className="ant_section_header">
              <h2 className="ant_section_title">Frequently Asked Questions</h2>
            </div>
            <div className="ant_faq_list">
              {faqs.map((faq, index) => (
                <div key={index} className="ant_faq_item">
                  <button
                    onClick={() => toggleFaq(index)}
                    className="ant_faq_question"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`ant_faq_icon ${openFaq === index ? "rotated" : ""}`}
                    />
                  </button>
                  {openFaq === index && (
                    <div className="ant_faq_answer">
                      <p>{faq.answer}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="ant_cta">
          <div className="ant_cta_container">
            <h2 className="ant_cta_title">Get Rid of Ants Today</h2>
            <p className="ant_cta_subtitle">
              Professional ant control with colony elimination guarantee.
            </p>
            <button onClick={handleBookService} className="ant_cta_btn">
              Book This Service
            </button>
          </div>
        </section>
      </div>
    </>
  );
};

export { AntControl };
