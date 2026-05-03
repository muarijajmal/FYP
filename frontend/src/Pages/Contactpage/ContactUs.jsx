// Contactpage.jsx
import React, { useState } from "react";
import "./ContactUs.css";
import { ContactForm } from "../../Components/Sub_Components/ContactForm/ContactForm";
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
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const Contactpage = () => {
  const navigate = useNavigate();
  const [show, setShow] = useState("");

  const faqItems = [
    {
      id: "answer-one",
      q: "How can I book a service on this platform?",
      a: "You can book a service by creating an account and logging in. After login, select your required service, choose the date and time, and confirm your booking. You will receive a notification once your request is approved.",
    },
    {
      id: "answer-two",
      q: "Are service providers verified?",
      a: "Yes, all service providers are verified through identity checks, background screening, and skill assessment to ensure safety and service quality.",
    },
    {
      id: "answer-three",
      q: "What if I am not satisfied with a service?",
      a: "If you are not satisfied, you can submit a complaint through the Contact Us page or your dashboard. Our support team will review and resolve your issue as soon as possible.",
    },
    {
      id: "answer-four",
      q: "How can I contact customer support?",
      a: "You can contact our support team using the Contact Us form, email, or helpline number during working hours for quick assistance.",
    },
    {
      id: "answer-five",
      q: "Is my personal information secure?",
      a: "Yes, we use secure authentication and data protection systems to keep your personal information safe and confidential.",
    },
    {
      id: "answer-six",
      q: "How can I become a service provider?",
      a: "You can register through the 'Join as a Provider' option and submit your documents. After verification, you can start offering your services on the platform.",
    },
  ];

  return (
    <main className="contact_page">
      {/* Hero Section with Contact Header */}
      <section className="contact_hero">
        <div className="contact_hero_content">
          <div className="contact_hero_badge">
            <Headphones size={20} />
            <span>24/7 Support Available</span>
          </div>
          <h1 className="contact_hero_title">Contact Us</h1>
          <p className="contact_hero_subtitle">
            Get in touch with our support team for assistance, inquiries, and
            service-related issues.
          </p>
          <div className="contact_hero_stats">
            <div className="contact_hero_stat">
              <span className="stat_number">24/7</span>
              <span className="stat_label">Support</span>
            </div>
            <div className="contact_hero_stat">
              <span className="stat_number">100%</span>
              <span className="stat_label">Satisfaction</span>
            </div>
            <div className="contact_hero_stat">
              <span className="stat_number">15min</span>
              <span className="stat_label">Response Time</span>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Info & Form Section */}
      <section className="contact_info_section">
        <div className="contact_info_container">
          {/* Left Side - Contact Details */}
          <div className="contact_details">
            <div className="contact_details_header">
              <h2>Keep in Touch With Us</h2>
              <p>
                We are always here to support you with your service bookings,
                inquiries, and feedback. Feel free to contact us anytime for
                reliable assistance.
              </p>
            </div>

            <div className="contact_details_items">
              <div className="contact_detail_item">
                <div className="contact_detail_icon">
                  <MapPin size={24} />
                </div>
                <div className="contact_detail_text">
                  <h3>Our Address</h3>
                  <p>Four Season Colony, Samanabad, Faisalabad, Pakistan</p>
                </div>
              </div>

              <div className="contact_detail_item">
                <div className="contact_detail_icon">
                  <Phone size={24} />
                </div>
                <div className="contact_detail_text">
                  <h3>Phone Number</h3>
                  <p>+92 3XX XXX XXXX</p>
                  <span className="contact_detail_note">
                    (Customer Support: 9:00 AM – 6:00 PM)
                  </span>
                </div>
              </div>

              <div className="contact_detail_item">
                <div className="contact_detail_icon">
                  <Mail size={24} />
                </div>
                <div className="contact_detail_text">
                  <h3>Email Address</h3>
                  <p>support@householdservices.com</p>
                  <p>info@householdservices.com</p>
                </div>
              </div>

              <div className="contact_detail_item">
                <div className="contact_detail_icon">
                  <Clock size={24} />
                </div>
                <div className="contact_detail_text">
                  <h3>Working Hours</h3>
                  <p>Monday - Friday: 9:00 AM - 6:00 PM</p>
                  <p>Saturday: 10:00 AM - 4:00 PM</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Contact Form */}
          <div className="contact_form_wrapper">
            <ContactForm />
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="contact_map_section">
        <div className="contact_map_container">
          <div className="contact_map_header">
            <h2>Find Us on Map</h2>
            <p>Visit our office location for any in-person inquiries</p>
          </div>
          <div className="contact_map">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13630.329188390626!2d73.0543934354086!3d31.342906915216194!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39225d9871aa0831%3A0xfc1df9f8ee4982ee!2sFour%20Season%20Housing%20Faisalabad%2C%20Pakistan!5e0!3m2!1sen!2s!4v1773560118276!5m2!1sen!2s"
              width="100%"
              height="100%"
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Household Services Location"
            ></iframe>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="contact_faq_section">
        <div className="contact_faq_container">
          <div className="contact_faq_header">
            <div className="contact_faq_badge">
              <MessageCircle size={18} />
              <span>FAQs</span>
            </div>
            <h2>Frequently Asked Questions</h2>
            <p>
              Explore our FAQs to learn more about our services, policies, and
              customer support.
            </p>
          </div>

          <div className="contact_faq_list">
            {faqItems.map((item) => (
              <article key={item.id} className="contact_faq_item">
                <div
                  className="contact_faq_question"
                  onClick={() => setShow(show === item.id ? "" : item.id)}
                >
                  <span>{item.q}</span>
                  <button className="contact_faq_toggle">
                    {show === item.id ? (
                      <Minus size={18} />
                    ) : (
                      <Plus size={18} />
                    )}
                  </button>
                </div>
                {show === item.id && (
                  <div className="contact_faq_answer">
                    <p>{item.a}</p>
                  </div>
                )}
              </article>
            ))}
          </div>

          <div className="contact_faq_cta">
            <p>Back to Home </p>
            <button
              className="contact_faq_cta_btn"
              onClick={() => navigate("/")}
            >
              Get in Touch
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </section>
    </main>
  );
};

export { Contactpage };
