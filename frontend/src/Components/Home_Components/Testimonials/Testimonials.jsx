import React from "react";
import "./Testimonials.css";

const testimonials = [
  {
    id: 1,
    name: "Zahra bibi",
    role: "Property Manager",
    text: "EliteHome made managing our home so much easier. We find good workers and book cleaning services all in one place.",
    avatar: "/imges/avatar.avif",
  },
  {
    id: 2,
    name: "Sara Ali",
    role: "Homeowner",
    text: "I love shopping on EliteHome. I find amazing homemade products and also help local small businesses grow.",
    avatar: "/imges/avatar1.avif",
  },
  {
    id: 3,
    name: "Noor Ahmad",
    role: "Housekeeping Professional",
    text: "The CV builder and training helped me get a great job. This platform really helps workers grow and find good opportunities.",
    avatar: "/imges/avatar2.avif",
  },
];

const Testimonials = () => {
  return (
    <section className="testimonials-section">
      <div className="testimonials-container">
        <div className="testimonials-header">
          <h2 className="testimonials-title">Trusted by the Elite</h2>
          <p className="testimonials-subtitle">
            Real stories from our global community of users.
          </p>
        </div>

        <div className="testimonials-grid">
          {testimonials.map((t) => (
            <div key={t.id} className="t-card">
              <div className="quote-icon">"</div>
              <p className="t-text">{t.text}</p>
              <div className="t-user">
                <img src={t.avatar} alt={t.name} className="t-avatar" />
                <div className="t-info">
                  <div className="t-name">{t.name}</div>
                  <div className="t-role">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export { Testimonials };
