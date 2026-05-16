import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import axios from "axios";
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
  CheckCircle,
  AlertCircle,
} from "lucide-react";
import "./EmployeeSupport.css";
import { backend_Url } from "../../../../../Config";

// Zod Schema for validation
const supportTicketSchema = z.object({
  subject: z
    .string()
    .min(5, "Subject must be at least 5 characters")
    .max(100, "Subject is too long"),
  message: z
    .string()
    .min(20, "Message must be at least 20 characters")
    .max(1000, "Message is too long"),
  category: z.string().optional(),
});

const EmployeeSupport = () => {
  const [openFaq, setOpenFaq] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [tickets, setTickets] = useState([]);
  const [faqs, setFaqs] = useState([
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
  ]);

  const quickLinks = [
    { icon: BookOpen, label: "View Training Resources", link: "/training" },
    { icon: Shield, label: "Safety Guidelines", link: "/safety" },
    { icon: FileText, label: "Terms of Service", link: "/terms" },
    { icon: Shield, label: "Privacy Policy", link: "/privacy" },
  ];

  // React Hook Form setup
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(supportTicketSchema),
    defaultValues: {
      subject: "",
      message: "",
      category: "general",
    },
  });

  // Fetch tickets on component mount
  useEffect(() => {
    fetchTickets();
  }, []);

  // Fetch support tickets from backend
  const fetchTickets = async () => {
    try {
      const response = await axios.get(
        `${backend_Url}/api/employee/support`,
      );
      if (response.data) {
        setTickets(response.data);
      }
    } catch (error) {
      console.error("Error fetching tickets:", error);
    }
  };

  // Handle form submission
  const onSubmit = async (data) => {
    setIsLoading(true);
    setError("");

    try {
      const ticketData = {
        ...data,
        status: "open",
        date: new Date().toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
        }),
      };

      const response = await axios.post(
        `${backend_Url}/api/employee/support`,
        ticketData,
      );

      if (response.data.success) {
        setSubmitted(true);
        reset(); // Reset form
        fetchTickets(); // Refresh tickets list

        // Hide success message after 5 seconds
        setTimeout(() => {
          setSubmitted(false);
        }, 5000);
      }
    } catch (error) {
      console.error("Error submitting ticket:", error);
      setError(
        error.response?.data?.message ||
          "Failed to submit ticket. Please try again.",
      );

      // Clear error after 5 seconds
      setTimeout(() => {
        setError("");
      }, 5000);
    } finally {
      setIsLoading(false);
    }
  };

  const handleQuickLinkClick = (link, label) => {
    // Navigate to different pages
    window.open(link, "_blank");
  };

  // Get status badge color
  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case "open":
        return "status-open";
      case "in-progress":
        return "status-progress";
      case "resolved":
        return "status-resolved";
      case "closed":
        return "status-closed";
      default:
        return "status-pending";
    }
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

        {/* Recent Tickets Section */}
        {tickets.length > 0 && (
          <section className="recent-tickets">
            <div className="tickets-header">
              <h3>📝 Your Recent Tickets</h3>
            </div>
            <div className="tickets-list">
              {tickets.slice(0, 3).map((ticket) => (
                <div key={ticket._id} className="ticket-item">
                  <div className="ticket-info">
                    <span className="ticket-id">
                      {ticket.ticketId || ticket._id.slice(-6)}
                    </span>
                    <span className="ticket-subject">{ticket.subject}</span>
                  </div>
                  <div className="ticket-status">
                    <span
                      className={`status-badge ${getStatusColor(ticket.status)}`}
                    >
                      {ticket.status || "Open"}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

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

              {/* Success Message */}
              {submitted && (
                <div className="employee_success_message">
                  <CheckCircle size={20} />
                  <div>
                    <strong>Ticket Submitted Successfully!</strong>
                    <p>We'll respond within 24 hours.</p>
                  </div>
                </div>
              )}

              {/* Error Message */}
              {error && (
                <div className="employee_error_message">
                  <AlertCircle size={20} />
                  <div>
                    <strong>Error!</strong>
                    <p>{error}</p>
                  </div>
                </div>
              )}

              <form
                onSubmit={handleSubmit(onSubmit)}
                className="employee_support_form"
              >
                <div className="employee_form_group">
                  <label className="employee_form_label">
                    Category <span className="required">*</span>
                  </label>
                  <select
                    {...register("category")}
                    className={`employee_form_select ${
                      errors.category ? "error-input" : ""
                    }`}
                  >
                    <option value="general">General Inquiry</option>
                    <option value="payment">Payment Issue</option>
                    <option value="technical">Technical Support</option>
                    <option value="account">Account Issues</option>
                    <option value="job">Job Related</option>
                  </select>
                  {errors.category && (
                    <span className="error-msg">{errors.category.message}</span>
                  )}
                </div>

                <div className="employee_form_group">
                  <label className="employee_form_label">
                    Subject <span className="required">*</span>
                  </label>
                  <input
                    type="text"
                    {...register("subject")}
                    className={`employee_form_input ${
                      errors.subject ? "error-input" : ""
                    }`}
                    placeholder="What do you need help with?"
                  />
                  {errors.subject && (
                    <span className="error-msg">{errors.subject.message}</span>
                  )}
                </div>

                <div className="employee_form_group">
                  <label className="employee_form_label">
                    Message <span className="required">*</span>
                  </label>
                  <textarea
                    {...register("message")}
                    rows={5}
                    className={`employee_form_textarea ${
                      errors.message ? "error-input" : ""
                    }`}
                    placeholder="Describe your issue or question in detail..."
                  />
                  {errors.message && (
                    <span className="error-msg">{errors.message.message}</span>
                  )}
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
