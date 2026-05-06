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
} from "lucide-react";
import "./ClientSupport.css";

const ClientSupport = () => {
  const [selectedCategory, setSelectedCategory] = useState("general");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const categories = [
    {
      id: "general",
      label: "General Inquiry",
      icon: HelpCircle,
      color: "brand",
    },
    { id: "booking", label: "Booking Issues", icon: BookOpen, color: "blue" },
    {
      id: "payment",
      label: "Payment & Refunds",
      icon: CreditCard,
      color: "green",
    },
    {
      id: "technical",
      label: "Technical Support",
      icon: AlertCircle,
      color: "purple",
    },
  ];

  const faqs = [
    {
      question: "How do I book a cleaning service?",
      answer:
        "Navigate to Cleaning Services, select your desired service, choose date and time, then confirm your booking.",
    },
    {
      question: "Can I reschedule or cancel my booking?",
      answer:
        "Yes, go to My Bookings and select the booking you wish to modify. Cancellations within 24 hours may incur a fee.",
    },
    {
      question: "How do I track my marketplace order?",
      answer:
        "Visit My Orders and click on the order to view tracking information.",
    },
    {
      question: "What payment methods are accepted?",
      answer:
        "We accept all major credit cards, debit cards, and digital payment methods.",
    },
  ];

  const tickets = [
    {
      id: "#TKT-5678",
      subject: "Booking modification request",
      status: "In Progress",
      date: "Mar 1, 2026",
    },
    {
      id: "#TKT-5679",
      subject: "Payment not reflected",
      status: "Resolved",
      date: "Feb 27, 2026",
    },
  ];

  const quickActions = [
    { label: "View Booking Policy", icon: FileText },
    { label: "Refund Policy", icon: CreditCard },
    { label: "Safety Guidelines", icon: Shield },
    { label: "Terms of Service", icon: FileText },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setSubject("");
      setMessage("");
    }, 3000);
  };
  return (
    <>
      <main className="client_support_main">
        <div className="client_support_container">
          {/* Header */}
          <header className="client_support_header">
            <h1 className="client_support_title">Support Center</h1>
            <p className="client_support_subtitle">
              We're here to help with any questions or issues
            </p>
          </header>

          {/* Success Message */}
          {submitted && (
            <div className="client_success_message">
              <CheckCircle size={18} />
              <span>
                Your support ticket has been submitted! We'll respond within 24
                hours.
              </span>
            </div>
          )}

          <div className="client_support_grid">
            {/* Main Content */}
            <div className="client_support_main_content">
              {/* Contact Form */}
              <div className="client_card">
                <div className="client_card_header">
                  <MessageSquare size={22} />
                  <h2 className="client_card_title">Submit a Ticket</h2>
                </div>

                <form onSubmit={handleSubmit} className="client_support_form">
                  <div className="client_form_section">
                    <label className="client_form_label">Category</label>
                    <div className="client_categories_grid">
                      {categories.map((cat) => {
                        const Icon = cat.icon;
                        return (
                          <button
                            key={cat.id}
                            type="button"
                            onClick={() => setSelectedCategory(cat.id)}
                            className={`client_category_btn client_category_btn_${cat.color} ${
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

                  <div className="client_form_group">
                    <label htmlFor="subject" className="client_form_label">
                      Subject
                    </label>
                    <input
                      type="text"
                      id="subject"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder="Brief description of your issue"
                      required
                      className="client_form_input"
                    />
                  </div>

                  <div className="client_form_group">
                    <label htmlFor="message" className="client_form_label">
                      Message
                    </label>
                    <textarea
                      id="message"
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      rows={6}
                      placeholder="Provide details about your issue..."
                      required
                      className="client_form_textarea"
                    />
                  </div>

                  <button type="submit" className="client_submit_btn">
                    <Send size={18} />
                    Submit Ticket
                  </button>
                </form>
              </div>

              {/* My Tickets */}
              <div className="client_card">
                <div className="client_card_header">
                  <Clock size={22} />
                  <h2 className="client_card_title">My Tickets</h2>
                </div>
                <div className="client_table_wrapper">
                  <table className="client_table">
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
                          <td className="client_ticket_id">{ticket.id}</td>
                          <td>{ticket.subject}</td>
                          <td>
                            <span
                              className={`client_status_badge client_status_${ticket.status === "Resolved" ? "resolved" : "progress"}`}
                            >
                              {ticket.status}
                            </span>
                          </td>
                          <td className="client_ticket_date">{ticket.date}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* FAQs */}
              <div className="client_card">
                <div className="client_card_header">
                  <HelpCircle size={22} />
                  <h2 className="client_card_title">
                    Frequently Asked Questions
                  </h2>
                </div>
                <div className="client_faq_list">
                  {faqs.map((faq, index) => (
                    <div key={index} className="client_faq_item">
                      <div className="client_faq_question">
                        <HelpCircle size={16} />
                        <h3>{faq.question}</h3>
                      </div>
                      <p className="client_faq_answer">{faq.answer}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="client_support_sidebar">
              {/* Contact Info */}
              <div className="client_sidebar_card">
                <h3 className="client_sidebar_title">Contact Information</h3>
                <div className="client_contact_list">
                  <div className="client_contact_item">
                    <Mail size={18} />
                    <div>
                      <p className="client_contact_label">Email</p>
                      <a
                        href="mailto:support@EliteHome.com"
                        className="client_contact_value"
                      >
                        support@EliteHome.com
                      </a>
                    </div>
                  </div>
                  <div className="client_contact_item">
                    <Phone size={18} />
                    <div>
                      <p className="client_contact_label">Phone</p>
                      <span className="client_contact_value">
                        +1 (555) 123-4567
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Support Hours */}
              <div className="client_hours_card">
                <h3 className="client_sidebar_title">Support Hours</h3>
                <div className="client_hours_list">
                  <div className="client_hours_item">
                    <span>Monday - Friday:</span>
                    <span>9:00 AM - 6:00 PM</span>
                  </div>
                  <div className="client_hours_item">
                    <span>Saturday:</span>
                    <span>10:00 AM - 4:00 PM</span>
                  </div>
                  <div className="client_hours_item">
                    <span>Sunday:</span>
                    <span>Closed</span>
                  </div>
                </div>
                <p className="client_hours_note">
                  Average response time: 2-4 hours during business hours
                </p>
              </div>

              {/* Quick Actions */}
              <div className="client_sidebar_card">
                <h3 className="client_sidebar_title">Quick Actions</h3>
                <div className="client_quick_actions">
                  {quickActions.map((action, index) => {
                    const Icon = action.icon;
                    return (
                      <button key={index} className="client_quick_action_btn">
                        <Icon size={16} />
                        {action.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Live Chat CTA */}
              <div className="client_live_chat_card">
                <div className="client_live_chat_content">
                  <MessageSquare size={24} />
                  <h4>Live Chat Available</h4>
                  <p>Connect with our support team instantly</p>
                  <button className="client_live_chat_btn">
                    Start Live Chat
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
};

export { ClientSupport };
