import React, { useState } from "react";
import "./ContactUs.css";
import { ContactForm } from "../../Components/Sub_Components/ContactForm/ContactForm";
import { MapPin, Phone, Mail, Plus, Minus } from "lucide-react";

const Contactpage = () => {
  const [show, setShow] = useState("");
  return (
    <>
      <main className="contactpage-container">
        {/* Contact Header */}
        <header className="contact-section">
          <div className="contact-header">
            <h1>Contact Us</h1>
            <p>
              Get in touch with our support team for assistance, inquiries, and
              service-related issues.
            </p>
          </div>

          {/* Contact Details */}
          <section className="contact-content">
            <h2 className="contact-heading">Keep in Touch With Us</h2>
            <p>
              We are always here to support you with your service bookings,
              inquiries, and feedback. Feel free to contact us anytime for
              reliable assistance.
            </p>

            <address className="contact-info">
              <div className="info-item">
                <MapPin size={24} className="icon" />
                <div className="info-text">
                  <h3>Address</h3>
                  <p>Four Season Colony, Samanabad, Faisalabad, Pakistan</p>
                </div>
              </div>

              <div className="info-item">
                <Phone size={24} className="icon" />
                <div className="info-text">
                  <h3>Phone</h3>
                  <p>+92 3XX XXX XXXX</p>
                  <p>(Customer Support: 9:00 AM – 6:00 PM)</p>
                </div>
              </div>

              <div className="info-item">
                <Mail size={24} className="icon" />
                <div className="info-text">
                  <h3>Email</h3>
                  <p>support@householdservices.com</p>
                  <p>info@householdservices.com</p>
                </div>
              </div>
            </address>
          </section>

          {/* Contact Form */}
          <section className="contactform">
            <ContactForm />
          </section>
        </header>

        {/* Map Section */}
        <section className="contact-map">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13630.329188390626!2d73.0543934354086!3d31.342906915216194!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39225d9871aa0831%3A0xfc1df9f8ee4982ee!2sFour%20Season%20Housing%20Faisalabad%2C%20Pakistan!5e0!3m2!1sen!2s!4v1773560118276!5m2!1sen!2s"
            width="100%"
            height="500"
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="CleanHub Location"
          ></iframe>
        </section>

        {/* FAQ Section */}
        <section className="question-section">
          <header className="heading">
            <h2>Frequently Asked Questions</h2>
            <p>
              Explore our FAQs to learn more about our services, policies, and
              customer support.
            </p>
          </header>

          <div className="questions">
            {[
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
                a: "You can register through the “Join as a Provider” option and submit your documents. After verification, you can start offering your services on the platform.",
              },
            ].map((item) => (
              <article key={item.id} className="Q-one">
                <div className="question-one">
                  <p>{item.q}</p>
                  <button
                    onClick={() => setShow(show === item.id ? "" : item.id)}
                  >
                    {show === item.id ? (
                      <Minus size={16} />
                    ) : (
                      <Plus size={16} />
                    )}
                  </button>
                </div>
                {show === item.id && (
                  <div className="answer-one">
                    <p>{item.a}</p>
                    <button onClick={() => setShow("")}>
                      <Minus size={16} />
                    </button>
                  </div>
                )}
              </article>
            ))}
          </div>
        </section>
      </main>
    </>
  );
};

export { Contactpage };
