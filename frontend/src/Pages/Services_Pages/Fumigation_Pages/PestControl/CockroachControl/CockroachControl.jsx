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
      title: "Inspection",
      description:
        "We check your home to find where cockroaches are hiding and how bad the problem is.",
    },
    {
      title: "Custom Treatment Plan",
      description:
        "We make a plan that works best for your home and your situation.",
    },
    {
      title: "Professional Treatment",
      description:
        "We apply safe gel baits, sprays, and powders in the right places.",
    },
    {
      title: "Follow-up & Prevention",
      description:
        "We visit again to make sure cockroaches are gone and give tips to keep them away.",
    },
  ];

  const benefits = [
    "Get rid of disease-carrying cockroaches",
    "Safe for children and pets",
    "Long-lasting protection",
    "Eco-friendly treatment methods",
    "Certified professional technicians",
    "90-day service warranty",
  ];

  const safetyPoints = [
    "We use only approved and safe pesticides",
    "Safe for pets and children",
    "No strong smells",
    "No need to leave your home",
    "Technicians use proper safety equipment",
    "Full safety instructions provided",
  ];

  const faqs = [
    {
      question: "How long does the treatment take?",
      answer:
        "Cockroach treatment usually takes 1-2 hours depending on your home size and how bad the problem is. Our team works efficiently while making sure every area is covered.",
    },
    {
      question: "When will I see results?",
      answer:
        "You will see fewer cockroaches within 24-48 hours. Complete removal usually takes 7-14 days as the treatment reaches all hiding spots.",
    },
    {
      question: "Is the treatment safe for my family?",
      answer:
        "Yes, absolutely. We use family-safe products. During treatment, we suggest keeping kids and pets away from treated areas for 2-3 hours.",
    },
    {
      question: "Do I need to prepare my home?",
      answer:
        "Only a little preparation needed. Clean kitchen surfaces, put away food, and give us access to areas where you've seen cockroaches. Our team will guide you.",
    },
    {
      question: "What's included in the warranty?",
      answer:
        "Our 90-day warranty includes free follow-up treatments if cockroaches come back. We also give prevention advice during this period.",
    },
  ];

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const handleBookService = () => {
    navigate("/services/fumigation/booking");
  };

  return (
    <>
      <div className="cockroach_control">
        {/* Hero Section */}
        <section className="cockroach_hero">
          <div className="cockroach_hero_container">
            <Link to="/services/fumigationpage" className="cockroach_back_btn">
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
              Professional cockroach removal with guaranteed results. Safe and
              effective treatment by certified pest control experts.
            </p>
          </div>
        </section>

        {/* Service Description */}
        <section className="cockroach_description">
          <div className="cockroach_container">
            <div className="cockroach_description_grid">
              <div className="cockroach_description_content">
                <h2 className="cockroach_section_title">
                  Complete Cockroach Removal
                </h2>
                <p className="cockroach_description_text">
                  Cockroaches are dangerous - they carry diseases, contaminate
                  food, and multiply fast. Our professional service removes
                  current cockroaches and stops future problems.
                </p>
                <p className="cockroach_description_text">
                  We use advanced gel baits, targeted sprays, and proven methods
                  to kill cockroaches at their source. Our eco-friendly approach
                  is safe for your family and pets but very effective against
                  all cockroach types.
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
              <h2 className="cockroach_section_title">How We Work</h2>
              <p className="cockroach_section_subtitle">
                A simple 4-step process to remove cockroaches completely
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
              <h2 className="cockroach_section_title">Clear Pricing</h2>
              <p className="cockroach_section_subtitle">
                Affordable rates with no hidden charges
              </p>
            </div>
            <div className="cockroach_pricing_card">
              <div className="cockroach_price">Starting from PKR 2,500</div>
              <p className="cockroach_price_subtitle">
                For standard home treatment
              </p>
              <div className="cockroach_price_grid">
                <div className="cockroach_price_item">
                  <CheckCircle size={20} />
                  <span>Complete home inspection</span>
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
                *Final price may vary based on home size and infestation level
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
              Ready to Get Rid of Cockroaches?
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
