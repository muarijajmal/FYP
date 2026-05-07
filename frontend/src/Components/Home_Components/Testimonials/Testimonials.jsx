import React from "react";
import "./Testimonials.css";

const testimonials = [
  {
    id: 1,
    name: "Jonathan Wick",
    role: "Estate Manager",
    text: "EliteHome has streamlined our entire household operation. From finding qualified staff to booking deep cleaning services, it's all in one place.",
    avatar: "https://i.pravatar.cc/150?u=1",
  },
  {
    id: 2,
    name: "Serena Williams",
    role: "Homeowner",
    text: "The marketplace is a treasure trove of artisan goods. I love supporting small businesses while getting the best quality for my home.",
    avatar: "https://i.pravatar.cc/150?u=2",
  },
  {
    id: 3,
    name: "Markus Aurelius",
    role: "Housekeeping Pro",
    text: "Thanks to the CV builder and training modules, I was able to secure a placement at a top-tier estate. This platform truly empowers professionals.",
    avatar: "https://i.pravatar.cc/150?u=3",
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
