import React, { useState } from "react";
import "./ContactForm.css";
import { CheckCircle, Send } from "lucide-react";

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  return (
    <>
      <div className="contactform-container">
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
      </div>
    </>
  );
};

export { ContactForm };
