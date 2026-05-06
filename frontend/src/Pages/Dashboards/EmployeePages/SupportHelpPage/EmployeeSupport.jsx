// EmployeeSupport.jsx
import { useState } from "react";

import {
  ChevronDown,
  Send,
  Mail,
  Phone,
  Clock,
  HelpCircle,
  FileText,
  Shield,
  BookOpen,
  MessageCircle,
} from "lucide-react";
import "./EmployeeSupport.css";

const EmployeeSupport = () => {
  const [openFaq, setOpenFaq] = useState(null);
  const [formData, setFormData] = useState({
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const faqs = [
    {
      id: 1,
      question: "How do I update my availability?",
      answer:
        "Go to your Profile page and update your schedule in the Availability section. Make sure to save your changes.",
    },
    {
      id: 2,
      question: "When will I receive my payment?",
      answer:
        "Payments are processed weekly on Fridays. Funds will be deposited into your registered bank account within 2-3 business days.",
    },
    {
      id: 3,
      question: "How can I cancel or reschedule a job?",
      answer:
        "Navigate to Job Management, find the job you want to modify, and click the action menu. You can reschedule up to 24 hours before the job start time.",
    },
    {
      id: 4,
      question: "What should I do if a client is not satisfied?",
      answer:
        "Contact admin support immediately through the chat feature. We'll work with you and the client to resolve any issues.",
    },
    {
      id: 5,
      question: "How do I improve my rating?",
      answer:
        "Provide excellent service, communicate clearly with clients, arrive on time, and go the extra mile. Consistency is key!",
    },
  ];

  const quickLinks = [
    { icon: BookOpen, label: "View Training Resources", link: "#" },
    { icon: Shield, label: "Safety Guidelines", link: "#" },
    { icon: FileText, label: "Terms of Service", link: "#" },
    { icon: Shield, label: "Privacy Policy", link: "#" },
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate API call
    setTimeout(() => {
      setSubmitted(true);
      setFormData({ subject: "", message: "" });
      setIsLoading(false);
      setTimeout(() => setSubmitted(false), 5000);
    }, 1500);
  };

  const handleQuickLinkClick = (link, label) => {
    alert(`Functionality: Navigate to ${label}`);
  };

  return (
    <div className="employee_support">
      <main className="employee_support_main">
        <header className="employee_support_header">
          <div className="employee_support_header_icon">
            <HelpCircle size={32} />
          </div>
          <h1 className="employee_support_title">Support & Help</h1>
          <p className="employee_support_subtitle">
            Get answers to your questions or contact our support team
          </p>
        </header>

        {/* Emergency Section */}
        <section className="emergency-section">
          <h3>🚨 Emergency Support</h3>
          <p>
            If you are facing an urgent issue during a job or feel unsafe,
            immediately contact the admin.
          </p>

          {/* Direct Call Button */}
          <a href="tel:+923001234567" className="emergency-btn">
            Call Admin Now
          </a>
        </section>

        {/* Contact Support */}
        <section className="contact-support">
          <h3>📞 Contact Support (Non-Emergency)</h3>

          <ul>
            <li>
              <strong>Email:</strong> support@homeservice.com
            </li>
            <li>
              <strong>Helpline:</strong> +92 311 9876543
            </li>
            <li>
              <strong>Office Hours:</strong> 9:00 AM – 6:00 PM
            </li>
          </ul>
        </section>

        <div className="employee_support_grid">
          {/* FAQ Section */}
          <div className="employee_support_faq_section">
            <div className="employee_card">
              <div className="employee_card_header">
                <MessageCircle className="employee_card_icon" />
                <h2 className="employee_card_title">
                  Frequently Asked Questions
                </h2>
              </div>
              <div className="employee_faq_list">
                {faqs.map((faq, index) => (
                  <div key={faq.id} className="employee_faq_item">
                    <button
                      onClick={() =>
                        setOpenFaq(openFaq === index ? null : index)
                      }
                      className="employee_faq_question"
                    >
                      <span className="employee_faq_question_text">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`employee_faq_icon ${
                          openFaq === index ? "rotated" : ""
                        }`}
                      />
                    </button>
                    {openFaq === index && (
                      <div className="employee_faq_answer">{faq.answer}</div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div className="employee_card employee_quick_links">
              <div className="employee_card_header">
                <FileText className="employee_card_icon" />
                <h3 className="employee_card_title">Quick Links</h3>
              </div>
              <div className="employee_links_list">
                {quickLinks.map((link, idx) => {
                  const Icon = link.icon;
                  return (
                    <button
                      key={idx}
                      onClick={() =>
                        handleQuickLinkClick(link.link, link.label)
                      }
                      className="employee_link_item"
                    >
                      <Icon size={16} />
                      <span>{link.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Contact Support Form */}
          <div className="employee_support_contact_section">
            <div className="employee_card">
              <div className="employee_card_header">
                <MessageCircle className="employee_card_icon" />
                <h2 className="employee_card_title">Contact Support</h2>
              </div>

              {submitted && (
                <div className="employee_success_message">
                  <div className="employee_success_icon">✓</div>
                  <div>
                    <strong>Ticket Submitted!</strong>
                    <p>We'll respond within 24 hours.</p>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="employee_support_form">
                <div className="employee_form_group">
                  <label className="employee_form_label">Subject</label>
                  <input
                    type="text"
                    value={formData.subject}
                    onChange={(e) =>
                      setFormData({ ...formData, subject: e.target.value })
                    }
                    className="employee_form_input"
                    placeholder="What do you need help with?"
                    required
                  />
                </div>

                <div className="employee_form_group">
                  <label className="employee_form_label">Message</label>
                  <textarea
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    rows={5}
                    className="employee_form_textarea"
                    placeholder="Describe your issue or question in detail..."
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="employee_submit_btn"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <>
                      <span className="employee_spinner"></span>
                      Submitting...
                    </>
                  ) : (
                    <>
                      <Send size={18} />
                      Submit Ticket
                    </>
                  )}
                </button>
              </form>
            </div>

            {/* Contact Info */}
            <div className="employee_card employee_contact_info">
              <div className="employee_card_header">
                <Phone className="employee_card_icon" />
                <h3 className="employee_card_title">Other Ways to Reach Us</h3>
              </div>
              <div className="employee_contact_list">
                <div className="employee_contact_item">
                  <Mail size={18} className="employee_contact_icon" />
                  <div>
                    <span className="employee_contact_label">Email</span>
                    <a
                      href="mailto:support@EliteHome.com"
                      className="employee_contact_value"
                    >
                      support@EliteHome.com
                    </a>
                  </div>
                </div>
                <div className="employee_contact_item">
                  <Phone size={18} className="employee_contact_icon" />
                  <div>
                    <span className="employee_contact_label">Phone</span>
                    <span className="employee_contact_value">
                      +1 (555) 123-4567
                    </span>
                  </div>
                </div>
                <div className="employee_contact_item">
                  <Clock size={18} className="employee_contact_icon" />
                  <div>
                    <span className="employee_contact_label">Hours</span>
                    <span className="employee_contact_value">
                      Mon-Fri: 9AM - 6PM EST
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Emergency Support */}
            <div className="employee_emergency_card">
              <div className="employee_emergency_content">
                <div className="employee_emergency_icon">🚨</div>
                <div>
                  <h4>Emergency Support</h4>
                  <p>For urgent issues, please call our emergency hotline</p>
                  <a
                    href="tel:+18005550199"
                    className="employee_emergency_phone"
                  >
                    +1 (800) 555-0199
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export { EmployeeSupport };
