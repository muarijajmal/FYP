import React from "react";
import "./Testimonials.css";
import { Star } from "lucide-react";

const Testimonials = () => {
  const testimonials = [
    {
      name: "Ali Khan",
      role: "Homeowner",
      rating: 5,
      content: "Amazing cleaning service! My house has never looked better.",
    },
    {
      name: "Sara Ahmed",
      role: "Seller",
      rating: 4,
      content: "The marketplace helped me sell my cleaning products easily.",
    },
    {
      name: "Usman Tariq",
      role: "Job Seeker",
      rating: 5,
      content: "I found a cleaning job within a week. Great platform!",
    },
  ];

  return (
    <>
      <section className="testimonials-section">
        <div className="testimonials-container">
          {/* Header */}
          <header className="testimonials-header">
            <h2>What Our Users Say</h2>
            <p>Join thousands of satisfied customers</p>
          </header>

          {/* Testimonials Grid */}
          <div className="testimonials-grid">
            {testimonials.map((testimonial) => (
              <article key={testimonial.name} className="testimonial-card">
                {/* Rating */}
                <div className="testimonial-rating">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} size={18} className="star-icon" />
                  ))}
                </div>

                {/* Review */}
                <p className="testimonial-text">"{testimonial.content}"</p>

                {/* User */}
                <div className="testimonial-user">
                  <h4>{testimonial.name}</h4>
                  <span>{testimonial.role}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export { Testimonials };
