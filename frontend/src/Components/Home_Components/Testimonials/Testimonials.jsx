import React from "react";
import "./Testimonials.css";
import { Star, Quote, Verified } from "lucide-react";

const Testimonials = () => {
  const testimonials = [
    {
      name: "Ali Khan",
      role: "Estate Manager",
      rating: 5,
      content:
        "EliteHome redefined our staffing velocity. We recruited 4 elite technicians within 72 hours of protocol posting.",
      avatar:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
    },
    {
      name: "Sara Ahmed",
      role: "Yield Optimizer",
      rating: 5,
      content:
        "The transparency in yield benchmarks allowed us to attract higher-tier specialists who value professional integrity.",
      avatar:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
    },
    {
      name: "Usman Tariq",
      role: "Lead Specialist",
      rating: 5,
      content:
        "Finally, a platform that understands molecular cleaning as a craft. My compensation doubled since joining the Elite network.",
      avatar:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop",
    },
  ];

  return (
    <section className="testimonials-section">
      <div className="section-container">
        <header className="section-head">
          <div className="badge">Social Verification</div>
          <h2>Legacy of Excellence</h2>
          <p>Voices from the heart of the EliteHome ecosystem.</p>
        </header>

        <div className="testimonials-grid">
          {testimonials.map((testimonial) => (
            <article key={testimonial.name} className="testimonial-card">
              <div className="quote-icon">
                <Quote size={40} />
              </div>

              <div className="testimonial-rating">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={14} fill="#f59e0b" color="#f59e0b" />
                ))}
              </div>

              <p className="testimonial-text">"{testimonial.content}"</p>

              <div className="user-info">
                <div className="avatar-box">
                  <img src={testimonial.avatar} alt={testimonial.name} />
                  <div className="verify-badge">
                    <Verified size={12} />
                  </div>
                </div>
                <div className="text-box">
                  <h4>{testimonial.name}</h4>
                  <span>{testimonial.role}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export { Testimonials };
