import React, { useState } from "react";
import "./Contactpage.css";
import { ContactForm } from "../../Components/Contactportion/ContactForm/ContactForm";
import { Navbar } from "../../Components/Navbar/Navbar";
import { Footer } from "../../Components/Footer/Footer";

const Contactpage = () => {
  const [show, setShow] = useState("");
  return (
    <>
    <Navbar/>
      <div className="contactpage-container">
        <div className="contact-section">
          <div className="contact-header">
            <h1>contact us</h1>
            <p>
              Get in touch with our support team for assistance, inquiries, and
              service-related issues.
            </p>
          </div>
          <div className="contact-content">
            <div className="contact-heading">
              <h2>Keep in Touch With Us</h2>
              <p>
                We are always here to support you with your service bookings,
                inquiries, and feedback. Feel free to contact us anytime for
                reliable assistance.
              </p>
            </div>

            <div className="address-content">
              <div className="icon">
                <i className="fa-solid fa-location-dot"></i>
              </div>
              <div className="content">
                <h3>adress</h3>
                <p>
                  Office No. 12, Main Service Plaza, Samanabad, Faisalabad,
                  Pakistan
                </p>
              </div>
            </div>
            <div className="phone-content">
              <div className="icon">
                <i className="fa-solid fa-phone"></i>
              </div>
              <div className="content">
                <h3>phone</h3>
                <div className="para">
                  <p>+92 3XX XXX XXXX</p>
                  <p>(Customer Support: 9:00 AM – 6:00 PM)</p>
                </div>
              </div>
            </div>
            <div className="email-content">
              <div className="icon">
                <i className="fa-solid fa-envelope"></i>
              </div>
              <div className="content">
                <h3>email</h3>
                <div className="para">
                  <p>support@householdservices.com </p>
                  <p>info@householdservices.com</p>
                </div>
              </div>
            </div>
          </div>
          <div className="contactform">
            <ContactForm />
          </div>
        </div>
        <div className="contact-map"></div>

        <div className="question-section">
          <div className="heading">
            <h2>Frequently Asked Questions</h2>
            <p>
              Explore our FAQs to learn more about our services, policies, and
              customer support.
            </p>
          </div>
          <div className="questions">
            <div className="Q-one">
              <div className="question-one">
                <p>How can I book a service on this platform?</p>
                <button onClick={() => setShow("answer-one")}>
                  <i className="fa-solid fa-plus"></i>
                </button>
              </div>
              {show === "answer-one" && (
                <div className="answer-one">
                  <p>
                    You can book a service by creating an account and logging
                    in. After login, select your required service, choose the
                    date and time, and confirm your booking. You will receive a
                    notification once your request is approved.
                  </p>
                  <button onClick={() => setShow("")}>
                    <i className="fa-solid fa-minus"></i>
                  </button>
                </div>
              )}
            </div>
            <div className="Q-one">
              <div className="question-one">
                <p>Are service providers verified?</p>
                <button onClick={() => setShow("answer-two")}>
                  <i className="fa-solid fa-plus"></i>
                </button>
              </div>
              {show === "answer-two" && (
                <div className="answer-one">
                  <p>
                    Yes, all service providers are verified through identity
                    checks, background screening, and skill assessment to ensure
                    safety and service quality.
                  </p>
                  <button onClick={() => setShow("")}>
                    <i className="fa-solid fa-minus"></i>
                  </button>
                </div>
              )}
            </div>
            <div className="Q-one">
              <div className="question-one">
                <p>What if I am not satisfied with a service?</p>
                <button onClick={() => setShow("answer-three")}>
                  <i className="fa-solid fa-plus"></i>
                </button>
              </div>
              {show === "answer-three" && (
                <div className="answer-one">
                  <p>
                    If you are not satisfied, you can submit a complaint through
                    the Contact Us page or your dashboard. Our support team will
                    review and resolve your issue as soon as possible.
                  </p>
                  <button onClick={() => setShow("")}>
                    <i className="fa-solid fa-minus"></i>
                  </button>
                </div>
              )}
            </div>
            <div className="Q-one">
              <div className="question-one">
                <p>How can I contact customer support?</p>
                <button onClick={() => setShow("answer-four")}>
                  <i className="fa-solid fa-plus"></i>
                </button>
              </div>
              {show === "answer-four" && (
                <div className="answer-one">
                  <p>
                    You can contact our support team using the Contact Us form,
                    email, or helpline number during working hours for quick
                    assistance.
                  </p>
                  <button onClick={() => setShow("")}>
                    <i className="fa-solid fa-minus"></i>
                  </button>
                </div>
              )}
            </div>
            <div className="Q-one">
              <div className="question-one">
                <p>Is my personal information secure?</p>
                <button onClick={() => setShow("answer-five")}>
                  <i className="fa-solid fa-plus"></i>
                </button>
              </div>
              {show === "answer-five" && (
                <div className="answer-one">
                  <p>
                    Yes, we use secure authentication and data protection
                    systems to keep your personal information safe and
                    confidential.
                  </p>
                  <button onClick={() => setShow("")}>
                    <i className="fa-solid fa-minus"></i>
                  </button>
                </div>
              )}
            </div>
            <div className="Q-one">
              <div className="question-one">
                <p>How can I become a service provider?</p>
                <button onClick={() => setShow("answer-six")}>
                  <i className="fa-solid fa-plus"></i>
                </button>
              </div>
              {show === "answer-six" && (
                <div className="answer-one">
                  <p>
                    You can register through the “Join as a Provider” option and
                    submit your documents. After verification, you can start
                    offering your services on the platform.
                  </p>
                  <button onClick={() => setShow("")}>
                    <i className="fa-solid fa-minus"></i>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
        
      </div>
      <Footer/>
    </>
  );
};

export { Contactpage };
