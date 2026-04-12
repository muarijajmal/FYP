import React, { useState } from "react";
import { ChevronDown, HelpCircle, MessageCircle } from "lucide-react";
import "./FumigationFAQ.css";

const FumigationFAQ = () => {
  const [openFaq, setOpenFaq] = useState(null);

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const faqs = [
    {
      question: "How long does fumigation take?",
      answer:
        "Fumigation typically takes 2-4 hours depending on property size and infestation severity. We'll provide a detailed timeline during inspection.",
    },
    {
      question: "Is it safe for pets?",
      answer:
        "Yes, all our treatments are pet-safe. We use eco-friendly chemicals approved by safety authorities. However, we recommend keeping pets away during treatment and for 2-3 hours after.",
    },
    {
      question: "Do we need to leave the house?",
      answer:
        "For most treatments, you can stay home. For heavy fumigation, we may recommend vacating for 4-6 hours. Our team will advise you based on the treatment type.",
    },
    {
      question: "How often should fumigation be done?",
      answer:
        "Preventive fumigation is recommended every 3-6 months. However, frequency depends on your location, property type, and pest history. Our experts will create a custom schedule for you.",
    },
    {
      question: "What chemicals do you use?",
      answer:
        "We use EPA-approved, eco-friendly chemicals that are safe for humans and pets. All our products are biodegradable and have minimal environmental impact.",
    },
    {
      question: "Do you offer emergency services?",
      answer:
        "Yes, we provide 24/7 emergency fumigation services for severe infestations. Call our helpline for immediate assistance.",
    },
  ];

  return (
    <>
      <section className="faq-section">
        <div className="faq-container">
          {/* Header */}
          <header className="faq-header">
            <div className="header-badge">
              <HelpCircle size={18} />
              <span>FAQ</span>
            </div>
            <h2 className="faq-title">Frequently Asked Questions</h2>
            <p className="faq-subtitle">Got questions? We've got answers</p>
          </header>

          {/* FAQ List */}
          <div className="faq-list">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;

              return (
                <article
                  key={index}
                  className={`faq-item ${isOpen ? "open" : ""}`}
                >
                  {/* Question */}
                  <button
                    className="faq-question"
                    onClick={() => toggleFaq(index)}
                    aria-expanded={isOpen}
                    aria-label={`Toggle answer for ${faq.question}`}
                  >
                    <span className="faq-text">{faq.question}</span>
                    <ChevronDown
                      className={`faq-icon ${isOpen ? "rotate" : ""}`}
                      size={20}
                    />
                  </button>

                  {/* Answer */}
                  <div
                    className={`faq-answer-wrapper ${isOpen ? "expanded" : ""}`}
                  >
                    {isOpen && (
                      <div className="faq-answer">
                        <p>{faq.answer}</p>
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>

          {/* Still have questions */}
          <div className="still-questions">
            <div className="questions-content">
              <MessageCircle size={24} />
              <div className="questions-text">
                <h3>Still have questions?</h3>
                <p>
                  Can't find the answer you're looking for? Please contact our
                  support team.
                </p>
              </div>
              <a href="/contact" className="contact-btn">
                Contact Support
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export { FumigationFAQ };
