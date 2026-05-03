import React, { useState } from "react";
import "./ContactUs.css";
import {
  MapPin,
  Phone,
  Mail,
  Plus,
  Minus,
  Clock,
  Headphones,
  MessageCircle,
  ChevronRight,
  ShieldCheck,
  Zap,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { ContactForm } from "../../Components/Sub_Components/ContactForm/ContactForm";

const Contactpage = () => {
  const navigate = useNavigate();
  const [show, setShow] = useState("");

  const faqItems = [
    {
      id: "answer-one",
      q: "How can I book a service on this platform?",
      a: "Institutional booking is handled through your authenticated dashboard. Select your required service, choose the time protocol, and once validated by our system, your placement is confirmed.",
    },
    {
      id: "answer-two",
      q: "Are service providers verified?",
      a: "Exclusively. All personnel undergo a 5-tier verification process including biometric ID checks, comprehensive background screening, and standardized skill assessments.",
    },
    {
      id: "answer-three",
      q: "What if I am not satisfied with a service?",
      a: "We maintain a Zero-Friction resolution policy. Submit your case via the Quality Assurance module in your dashboard for immediate mediation by our support tier.",
    },
    {
      id: "answer-four",
      q: "How can I contact customer support?",
      a: "Our Premium Support tier is available 24/7 through this portal. Enterprise clients have access to a dedicated account manager via priority lines.",
    },
    {
      id: "answer-five",
      q: "Is my personal information secure?",
      a: "Absolute security is our baseline. Data is encrypted using AES-256 protocols and stored on secure institutional servers with periodic security audits.",
    },
    {
      id: "answer-six",
      q: "How can I become a service provider?",
      a: "Professional initialization begins with the 'Candidate Registration' protocol. Submit your dossiers and certifications for review by our recruitment board.",
    },
  ];

  return (
    <main className="elite-contact-page">
      {/* ELITE HERO */}
      <section className="contact-hero">
        <div className="container">
          <div className="hero-content">
            <div className="support-badge">
              <Headphones size={18} />
              <span>Real-time Global Support 24/7</span>
            </div>
            <h1>
              Global <span className="accent">Concierge</span> & Support
            </h1>
            <p>
              Direct institutional access for service inquiries, technical
              mediation, and professional assistance across our global network.
            </p>
            <div className="hero-metrics">
              <div className="metric">
                <span className="val">24/7</span>
                <span className="lab">Coverage</span>
              </div>
              <div className="metric">
                <span className="val">100%</span>
                <span className="lab">Integrity</span>
              </div>
              <div className="metric">
                <span className="val">15m</span>
                <span className="lab">Response</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CORE CONTACT SECTION */}
      <section className="contact-interface">
        <div className="container">
          <div className="interface-grid">
            {/* Left Portion: Institutional Data */}
            <div className="contact-coordinates">
              <header className="coord-header">
                <span className="pre-span">Direct Access</span>
                <h2>Contact Protocols</h2>
                <p>
                  Maintain institutional communication through our verified
                  channels for secure service management.
                </p>
              </header>

              <div className="coordinates-list">
                <div className="coord-item">
                  <div className="coord-icon">
                    <MapPin size={24} />
                  </div>
                  <div className="coord-info">
                    <h4>Regional HQ</h4>
                    <p>Executive Plaza, Suite 402, Samanabad, Faisalabad, PK</p>
                  </div>
                </div>

                <div className="coord-item">
                  <div className="coord-icon">
                    <Phone size={24} />
                  </div>
                  <div className="coord-info">
                    <h4>Priority Helpline</h4>
                    <p>+92 3XX XXX XXXX</p>
                    <span className="sub-note">
                      Operational 09:00 – 21:00 UTC
                    </span>
                  </div>
                </div>

                <div className="coord-item">
                  <div className="coord-icon">
                    <Mail size={24} />
                  </div>
                  <div className="coord-info">
                    <h4>Digital Correspondance</h4>
                    <p>support@elitehome.academy</p>
                    <p>admin@elitehome.academy</p>
                  </div>
                </div>

                <div className="coord-item">
                  <div className="coord-icon">
                    <ShieldCheck size={24} />
                  </div>
                  <div className="coord-info">
                    <h4>Security Division</h4>
                    <p>Direct mediation for security incidents</p>
                    <p>safety@elitehome.academy</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Portion: The Form */}
            <div className="form-wrapper">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* GEOSPATIAL SECTION */}
      <section className="geospatial-section">
        <div className="container">
          <div className="geo-card shadow-xl">
            <div className="geo-header">
              <Zap size={24} className="text-emerald" />
              <h3>Find Our Physical Hub</h3>
            </div>
            <div className="map-frame">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13630.329188390626!2d73.0543934354086!3d31.342906915216194!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39225d9871aa0831%3A0xfc1df9f8ee4982ee!2sFour%20Season%20Housing%20Faisalabad%2C%20Pakistan!5e0!3m2!1sen!2s!4v1773560118276!5m2!1sen!2s"
                width="100%"
                height="100%"
                allowFullScreen=""
                loading="lazy"
                title="Elite Hub Location"
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="faq-section">
        <div className="container">
          <header className="faq-header">
            <div className="faq-badge">
              <MessageCircle size={18} />
              <span>Expert Knowledge Base</span>
            </div>
            <h2>Operational FAQs</h2>
            <p>
              Review our standardized procedures and institutional policies.
            </p>
          </header>

          <div className="faq-accordion">
            {faqItems.map((item) => (
              <div
                key={item.id}
                className={`faq-row ${show === item.id ? "active" : ""}`}
              >
                <button
                  className="faq-trigger"
                  onClick={() => setShow(show === item.id ? "" : item.id)}
                >
                  <span className="q-text">{item.q}</span>
                  <div className="toggle-box">
                    {show === item.id ? (
                      <Minus size={18} />
                    ) : (
                      <Plus size={18} />
                    )}
                  </div>
                </button>
                {show === item.id && (
                  <div className="faq-panel">
                    <p>{item.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="faq-footer">
            <p>Still require assistance?</p>
            <button className="return-btn" onClick={() => navigate("/")}>
              Home Portal <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </section>
    </main>
  );
};

export { Contactpage };
