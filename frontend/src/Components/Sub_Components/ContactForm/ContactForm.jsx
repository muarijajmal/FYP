import React, { useState } from "react";
import "./ContactForm.css";
import { CheckCircle, Send } from "lucide-react";

const ContactForm = ({ submitted, handleSubmit, handleChange, errors }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  return (
    <>
      <section className="contact-form-section">
        <div className="contact-form-container">
          <header className="contact-form-header">
            <h2>Send us a Message</h2>
          </header>

          {submitted && (
            <div className="form-success-message">
              <CheckCircle className="success-icon" />
              <div>
                <p className="success-title">Message sent successfully!</p>
                <p className="success-subtitle">We'll get back to you soon.</p>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="contact-form">
            {/* Name */}
            <div className="form-group">
              <label htmlFor="name">Full Name *</label>

              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className={`form-input ${errors.name ? "input-error" : ""}`}
                placeholder="John Doe"
              />

              {errors.name && <p className="error-text">{errors.name}</p>}
            </div>

            {/* Email */}
            <div className="form-group">
              <label htmlFor="email">Email Address *</label>

              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className={`form-input ${errors.email ? "input-error" : ""}`}
                placeholder="john@example.com"
              />

              {errors.email && <p className="error-text">{errors.email}</p>}
            </div>

            {/* Subject */}
            <div className="form-group">
              <label htmlFor="subject">Subject *</label>

              <input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                className={`form-input ${errors.subject ? "input-error" : ""}`}
                placeholder="How can we help?"
              />

              {errors.subject && <p className="error-text">{errors.subject}</p>}
            </div>

            {/* Message */}
            <div className="form-group">
              <label htmlFor="message">Message *</label>

              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows="6"
                className={`form-textarea ${
                  errors.message ? "input-error" : ""
                }`}
                placeholder="Tell us more about your inquiry..."
              ></textarea>

              {errors.message && <p className="error-text">{errors.message}</p>}
            </div>

            {/* Submit */}
            <button type="submit" className="submit-button">
              <Send className="send-icon" />
              Send Message
            </button>
          </form>
        </div>
      </section>

      {/* <div className="contactform-container">
        <div className="heading">
          <h1>tell me about yourself</h1>
        </div>
        <div className="para">
          We would love to hear from you—share your questions, feedback, or
          concerns, and our support team will respond as soon as possible.
        </div>
        <div className="form-section">
          <div className="form-inputs">
            <div className="name-input">
              <label>name</label>
              <input type="text" placeholder="enter your name" />
            </div>
            <div className="email-input">
              <label>email</label>
              <input type="email" placeholder="mano@gmail.com" />
            </div>
          </div>
          <div className="messages-input">
            <label>messages</label>
            <textarea placeholder="enter your message"></textarea>
          </div>
          <div className="message-btn">
            <button>
              send message <i className="fa-solid fa-square-arrow-up-right"></i>
            </button>
          </div>
        </div>
      </div> */}
    </>
  );
};

export { ContactForm };
