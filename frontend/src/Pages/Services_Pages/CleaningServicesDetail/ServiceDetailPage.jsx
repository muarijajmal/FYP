import React from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import "./ServiceDetailPage.css";
import {
  ArrowLeft,
  CheckCircle2,
  ShieldCheck,
  Clock,
  Star,
  Zap,
  Tag,
} from "lucide-react";
import { cleaningServicesData } from "../CleaningPage/cleaningServicesData";

export const ServiceDetailPage = () => {
  const { serviceId } = useParams();
  const navigate = useNavigate();
  const service = cleaningServicesData.find((s) => s.id === serviceId);

  if (!service) {
    return (
      <div className="service-not-found">
        <h2>Service not found</h2>
        <Link to="/services/cleaningPage">Back to all services</Link>
      </div>
    );
  }

  const Icon = service.icon;

  return (
    <main className="service-detail-view">
      {/* Top Banner */}
      <section className="detail-hero">
        <div className="container">
          <Link to="/services/cleaning-service" className="back-link">
            <ArrowLeft size={18} /> Back to Services
          </Link>

          <div className="hero-split">
            <div className="hero-text">
              <div className="bread-crumbs">
                <span>Cleaning</span> / <span>{service.category}</span>
              </div>
              <h1>{service.title}</h1>
              <p className="lead">{service.shortDesc}</p>

              <div className="quick-stats">
                <div className="q-item">
                  <Star size={18} className="text-emerald" />
                  <span>4.9 / 5 Rating</span>
                </div>
                <div className="q-item">
                  <Clock size={18} className="text-emerald" />
                  <span>2-4 Hours</span>
                </div>
                <div className="q-item">
                  <ShieldCheck size={18} className="text-emerald" />
                  <span>Insured Service</span>
                </div>
              </div>

              <div className="price-card-hero">
                {/* <div className="p-label">Starting from</div>
                <div className="p-value">Rs. {service.price}</div> */}
                <button
                  className="book-cta-btn"
                  onClick={() => navigate("/services/bookcleaning")}
                >
                  Book This Service Now
                </button>
              </div>
            </div>

            <div className="hero-visual">
              <div className="img-stack">
                <img
                  src={service.image}
                  alt={service.title}
                  className="main-img"
                />
                <div className="float-icon">
                  <Icon size={32} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <section className="detail-content">
        <div className="container">
          <div className="content-grid">
            {/* Left Col: Description & Included */}
            <div className="main-description">
              <div className="card-section">
                <h3>About This Service</h3>
                <p>{service.description}</p>
                <p>
                  We provide all the necessary tools and cleaning chemicals. You
                  don't need to provide anything. Our team is trained to handle
                  delicate surfaces and ensure a spotless finish.
                </p>
              </div>

              <div className="card-section">
                <h3>
                  <Zap size={20} className="text-emerald" /> What is Included?
                </h3>
                <div className="included-list">
                  {service.included.map((item, index) => (
                    <div key={index} className="included-item">
                      <CheckCircle2 size={20} className="text-emerald" />
                      <span>{item}</span>
                    </div>
                  ))}
                  <div className="included-item">
                    <CheckCircle2 size={20} className="text-emerald" />
                    <span>Complete sanitation of work area</span>
                  </div>
                  <div className="included-item">
                    <CheckCircle2 size={20} className="text-emerald" />
                    <span>Post-service inspection with customer</span>
                  </div>
                </div>
              </div>

              <div className="card-section">
                <h3>Frequently Asked Questions</h3>
                <div className="faq-mini">
                  <div className="faq-item">
                    <strong>Do I need to be home?</strong>
                    <p>
                      It is best if someone is there to let us in and check the
                      work at the end, but you can also leave keys with
                      security.
                    </p>
                  </div>
                  <div className="faq-item">
                    <strong>Are the cleaning liquids safe?</strong>
                    <p>
                      Yes, we use eco-friendly and pet-safe cleaning solutions
                      that are non-toxic.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Col: Booking Summary / Sticky */}
            <aside className="detail-sidebar">
              <div className="sticky-promo">
                <div className="promo-header">
                  <Tag size={20} />
                  <span>Limited Time Offer</span>
                </div>
                <h4>Save 10% on your first booking</h4>
                <p>
                  Use code <strong>WELCOME10</strong> at checkout to get an
                  instant discount.
                </p>

                <div className="guarantee">
                  <CheckCircle2 size={16} />
                  <span>100% Satisfaction Guarantee</span>
                </div>
              </div>

              <div className="related-help">
                <h4>Not sure?</h4>
                <p>
                  Chat with our cleaning expert to find the best plan for your
                  home.
                </p>
                <button className="chat-btn">Start Live Chat</button>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="safety-bar">
        <div className="container">
          <div className="safety-inner">
            <div className="s-block">
              <div className="s-icon">
                <ShieldCheck />
              </div>
              <span>Licensed & Bonded</span>
            </div>
            <div className="s-block">
              <div className="s-icon">
                <Star />
              </div>
              <span>Google Guaranteed</span>
            </div>
            <div className="s-block">
              <div className="s-icon">
                <Zap />
              </div>
              <span>Next-Day Availability</span>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};
