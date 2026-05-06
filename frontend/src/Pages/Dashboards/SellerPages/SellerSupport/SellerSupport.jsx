import React, { useState } from "react";
import {
  HelpCircle,
  MessageSquare,
  Mail,
  Phone,
  Send,
  Clock,
  CheckCircle,
  AlertCircle,
  BookOpen,
  FileText,
  Shield,
  CreditCard,
  MessageCircle,
  Truck,
} from "lucide-react";
import "./SellerSupport.css";

const SellerSupport = () => {
  const [selectedCategory, setSelectedCategory] = useState("general");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const categories = [
    {
      id: "general",
      label: "General Inquiry",
      icon: HelpCircle,
      color: "purple",
    },
    {
      id: "account",
      label: "Account Issues",
      icon: AlertCircle,
      color: "blue",
    },
    {
      id: "payment",
      label: "Payment & Billing",
      icon: CreditCard,
      color: "green",
    },
    {
      id: "technical",
      label: "Technical Support",
      icon: BookOpen,
      color: "orange",
    },
  ];

  const faqs = [
    {
      id: 1,
      question: "How do I add a new product?",
      answer: "Go to Products > Add New Product and fill in the details.",
    },
    {
      id: 2,
      question: "When will I receive my payments?",
      answer: "Payments are processed weekly and deposited to your account.",
    },
    {
      id: 3,
      question: "How can I promote my store?",
      answer: "Use our marketing tools in the Dashboard to create promotions.",
    },
    {
      id: 4,
      question: "What are the seller fees?",
      answer:
        "We charge a 10% commission on each sale, plus payment processing fees.",
    },
  ];

  const tickets = [
    {
      id: "#TKT-1234",
      subject: "Payment delay issue",
      status: "In Progress",
      date: "Mar 1, 2026",
    },
    {
      id: "#TKT-1235",
      subject: "Product listing question",
      status: "Resolved",
      date: "Feb 28, 2026",
    },
    {
      id: "#TKT-1236",
      subject: "Account verification",
      status: "Pending",
      date: "Feb 27, 2026",
    },
  ];

  const quickLinks = [
    { label: "Seller Guidelines", icon: FileText },
    { label: "Payment Policy", icon: CreditCard },
    { label: "Shipping Information", icon: Truck },
    { label: "Terms of Service", icon: FileText },
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setSubmitted(true);
      setIsLoading(false);
      setTimeout(() => {
        setSubmitted(false);
        setSubject("");
        setMessage("");
      }, 3000);
    }, 1500);
  };
  return (
    <>
      <div className="seller_support">
        <main className="seller_support_main">
          <div className="seller_support_container">
            {/* Header */}
            <header className="seller_support_header">
              <h1 className="seller_support_title">Support Center</h1>
              <p className="seller_support_subtitle">
                Get help with your seller account
              </p>
            </header>

            {/* Success Message */}
            {submitted && (
              <div className="seller_success_message">
                <CheckCircle size={18} />
                <span>
                  Your support ticket has been submitted! We'll respond within
                  24 hours.
                </span>
              </div>
            )}

            <div className="seller_support_grid">
              {/* Main Content */}
              <div className="seller_support_main_content">
                {/* Contact Form */}
                <div className="seller_card">
                  <div className="seller_card_header">
                    <MessageSquare size={22} />
                    <h2 className="seller_card_title">Submit a Ticket</h2>
                  </div>

                  <form onSubmit={handleSubmit} className="seller_support_form">
                    <div className="seller_form_section">
                      <label className="seller_form_label">Category</label>
                      <div className="seller_categories_grid">
                        {categories.map((cat) => {
                          const Icon = cat.icon;
                          return (
                            <button
                              key={cat.id}
                              type="button"
                              onClick={() => setSelectedCategory(cat.id)}
                              className={`seller_category_btn seller_category_btn_${cat.color} ${
                                selectedCategory === cat.id ? "active" : ""
                              }`}
                            >
                              <Icon size={20} />
                              <span>{cat.label}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="seller_form_group">
                      <label htmlFor="subject" className="seller_form_label">
                        Subject
                      </label>
                      <input
                        type="text"
                        id="subject"
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        placeholder="Brief description of your issue"
                        required
                        className="seller_form_input"
                      />
                    </div>

                    <div className="seller_form_group">
                      <label htmlFor="message" className="seller_form_label">
                        Message
                      </label>
                      <textarea
                        id="message"
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        rows={6}
                        placeholder="Provide details about your issue..."
                        required
                        className="seller_form_textarea"
                      />
                    </div>

                    <button
                      type="submit"
                      className="seller_submit_btn"
                      disabled={isLoading}
                    >
                      {isLoading ? (
                        <>
                          <span className="seller_spinner"></span>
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

                {/* My Tickets */}
                <div className="seller_card">
                  <div className="seller_card_header">
                    <Clock size={22} />
                    <h2 className="seller_card_title">My Tickets</h2>
                  </div>
                  <div className="seller_table_wrapper">
                    <table className="seller_table">
                      <thead>
                        <tr>
                          <th>Ticket ID</th>
                          <th>Subject</th>
                          <th>Status</th>
                          <th>Date</th>
                        </tr>
                      </thead>
                      <tbody>
                        {tickets.map((ticket) => (
                          <tr key={ticket.id}>
                            <td className="seller_ticket_id">{ticket.id}</td>
                            <td>{ticket.subject}</td>
                            <td>
                              <span
                                className={`seller_status_badge seller_status_${ticket.status.toLowerCase().replace(" ", "")}`}
                              >
                                {ticket.status}
                              </span>
                            </td>
                            <td className="seller_ticket_date">
                              {ticket.date}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* FAQs */}
                <div className="seller_card">
                  <div className="seller_card_header">
                    <HelpCircle size={22} />
                    <h2 className="seller_card_title">
                      Frequently Asked Questions
                    </h2>
                  </div>
                  <div className="seller_faq_list">
                    {faqs.map((faq) => (
                      <div key={faq.id} className="seller_faq_item">
                        <div className="seller_faq_question">
                          <HelpCircle size={16} />
                          <h3>{faq.question}</h3>
                        </div>
                        <p className="seller_faq_answer">{faq.answer}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Sidebar */}
              <div className="seller_support_sidebar">
                {/* Contact Info */}
                <div className="seller_sidebar_card">
                  <h3 className="seller_sidebar_title">Contact Information</h3>
                  <div className="seller_contact_list">
                    <div className="seller_contact_item">
                      <Mail size={18} />
                      <div>
                        <p className="seller_contact_label">Email</p>
                        <a
                          href="mailto:support@EliteHome.com"
                          className="seller_contact_value"
                        >
                          support@EliteHome.com
                        </a>
                      </div>
                    </div>
                    <div className="seller_contact_item">
                      <Phone size={18} />
                      <div>
                        <p className="seller_contact_label">Phone</p>
                        <span className="seller_contact_value">
                          +1 (555) 123-4567
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Support Hours */}
                <div className="seller_hours_card">
                  <h3 className="seller_sidebar_title">Support Hours</h3>
                  <div className="seller_hours_list">
                    <div className="seller_hours_item">
                      <span>Monday - Friday:</span>
                      <span>9:00 AM - 6:00 PM</span>
                    </div>
                    <div className="seller_hours_item">
                      <span>Saturday:</span>
                      <span>10:00 AM - 4:00 PM</span>
                    </div>
                    <div className="seller_hours_item">
                      <span>Sunday:</span>
                      <span>Closed</span>
                    </div>
                  </div>
                  <p className="seller_hours_note">
                    Average response time: 2-4 hours during business hours
                  </p>
                </div>

                {/* Quick Links */}
                <div className="seller_sidebar_card">
                  <h3 className="seller_sidebar_title">Quick Links</h3>
                  <div className="seller_quick_links">
                    {quickLinks.map((link, index) => {
                      const Icon = link.icon;
                      return (
                        <a key={index} href="#" className="seller_quick_link">
                          <Icon size={16} />
                          {link.label}
                        </a>
                      );
                    })}
                  </div>
                </div>

                {/* Live Chat CTA */}
                <div className="seller_live_chat_card">
                  <div className="seller_live_chat_content">
                    <MessageCircle size={24} />
                    <h4>Live Chat Available</h4>
                    <p>Connect with our support team instantly</p>
                    <button className="seller_live_chat_btn">
                      Start Live Chat
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </>
  );
};

export { SellerSupport };
