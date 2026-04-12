import React, { useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Star,
  MapPin,
  CheckCircle,
  Calendar,
  Clock,
  Award,
  Briefcase,
  Shield,
  MessageCircle,
} from "lucide-react";
import "./ProviderProfile.css";

const ProviderProfile = () => {
  const { providerId } = useParams();
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth());

  // Mock provider data
  const provider = {
    id: providerId,
    name: "Sarah Johnson",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800",
    rating: 4.9,
    reviews: 324,
    experience: "5 years",
    completedJobs: 458,
    location: "Downtown Area",
    verified: true,
    pricePerHour: 25,
    availability: "Available Today",
    bio: "Professional cleaner with 5 years of experience in residential and commercial cleaning. I take pride in delivering exceptional service and ensuring customer satisfaction. Specialized in deep cleaning, move-in/move-out cleaning, and regular housekeeping.",
    skills: [
      "Deep Cleaning",
      "Kitchen Cleaning",
      "Bathroom Sanitization",
      "Carpet & Upholstery",
      "Office Cleaning",
      "Eco-Friendly Products",
    ],
    certifications: [
      "Professional Cleaning Certification",
      "Safety & Hygiene Certified",
      "Background Verified",
    ],
  };

  const reviews = [
    {
      id: 1,
      author: "John Davis",
      rating: 5,
      date: "2 days ago",
      comment:
        "Excellent service! Sarah was very professional and thorough. My home has never looked this clean. Highly recommended!",
    },
    {
      id: 2,
      author: "Emily Chen",
      rating: 5,
      date: "1 week ago",
      comment:
        "Very satisfied with the cleaning service. Punctual, efficient, and paid attention to every detail. Will definitely book again.",
    },
    {
      id: 3,
      author: "Michael Brown",
      rating: 4,
      date: "2 weeks ago",
      comment:
        "Great job overall. The kitchen and bathrooms look amazing. Would appreciate a bit more attention to the living room next time.",
    },
    {
      id: 4,
      author: "Lisa Rodriguez",
      rating: 5,
      date: "3 weeks ago",
      comment:
        "Outstanding work! Very friendly and professional. Used eco-friendly products which I really appreciated. 5 stars!",
    },
  ];

  const gallery = [
    "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=400",
    "https://images.unsplash.com/photo-1556911220-bff31c812dba?w=400",
    "https://images.unsplash.com/photo-1584622781867-f0347ba8a78c?w=400",
    "https://images.unsplash.com/photo-1585421514738-01798e348b17?w=400",
    "https://images.unsplash.com/photo-1588854337221-4cf9fa96589e?w=400",
    "https://images.unsplash.com/photo-1563453392212-326f5e854473?w=400",
  ];

  // Simple calendar days
  const daysInMonth = 30;
  const availableDays = [5, 6, 7, 12, 13, 14, 19, 20, 21, 26, 27, 28];

  return (
    <>
      <main className="provider-container">
        {/* HEADER */}
        <header className="provider-header">
          <Link to="/cleaningPage" className="back-link">
            <ArrowLeft size={16} />
            Back
          </Link>
        </header>

        <section className="provider-layout">
          {/* LEFT */}
          <aside className="profile-card">
            <div className="image-box">
              <img src={provider.image} alt={provider.name} />
              {provider.verified && <span className="badge">Verified</span>}
            </div>

            <h1>{provider.name}</h1>

            <p className="rating">
              <Star className=" star" />
              {provider.rating} ({provider.reviews} reviews)
            </p>

            <div className="info">
              <p>
                <MapPin className=" small" />
                {provider.location}
              </p>
              <p>
                <Briefcase className=" small" />
                {provider.experience} experience
              </p>
              <p className="available">
                <Clock className=" small" />
                {provider.availability}
              </p>
            </div>

            <h2 className="price">${provider.pricePerHour}/hr</h2>

            <Link to={`/cleaning/booking?provider=${provider.id}`}>
              <button className="primary-btn">Book Now</button>
            </Link>

            <button className="secondary-btn">
              <MessageCircle className=" small" />
              Message
            </button>
          </aside>

          {/* RIGHT */}
          <section className="details">
            {/* ABOUT */}
            <article className="card">
              <h2>About</h2>
              <p>{provider.bio}</p>
            </article>

            {/* STATS */}
            <section className="stats">
              <div>
                <strong>{provider.completedJobs}</strong>
                <p>Jobs Completed</p>
              </div>
              <div>
                <strong>{provider.rating}</strong>
                <p>Rating</p>
              </div>
              <div>
                <strong>{provider.experience}</strong>
                <p>Experience</p>
              </div>
            </section>

            {/* SKILLS */}
            <article className="card">
              <h2>Skills & Services</h2>
              <div className="tags">
                {provider.skills.map((s, i) => (
                  <span key={i}>{s}</span>
                ))}
              </div>
            </article>

            {/* CERTIFICATIONS */}
            <article className="card">
              <h2>Certifications</h2>
              <div className="cert-list">
                {provider.certifications.map((cert, i) => (
                  <div key={i} className="cert">
                    <Shield className=" small green" />
                    <span>{cert}</span>
                  </div>
                ))}
              </div>
            </article>

            {/* GALLERY */}
            <article className="card">
              <h2>Work Gallery</h2>
              <div className="gallery">
                {gallery.map((img, i) => (
                  <img key={i} src={img} alt="work" />
                ))}
              </div>
            </article>

            {/* CALENDAR */}
            <article className="card">
              <h2>Availability Calendar</h2>

              <select
                className="month-select"
                value={selectedMonth}
                onChange={(e) => setSelectedMonth(Number(e.target.value))}
              >
                <option value={0}>January</option>
                <option value={1}>February</option>
                <option value={2}>March</option>
              </select>

              <div className="calendar">
                {Array.from({ length: daysInMonth }).map((_, i) => {
                  const day = i + 1;
                  const available = availableDays.includes(day);
                  return (
                    <div
                      key={day}
                      className={available ? "day available" : "day"}
                    >
                      {day}
                    </div>
                  );
                })}
              </div>
            </article>

            {/* REVIEWS */}
            <article className="card">
              <h2>Customer Reviews</h2>
              {reviews.map((r) => (
                <div key={r.id} className="review">
                  <div className="review-header">
                    <strong>{r.author}</strong>
                    <div className="review-rating">
                      <Star className=" star small" />
                      <span>{r.rating}</span>
                    </div>
                  </div>
                  <small className="review-date">{r.date}</small>
                  <p className="review-comment">{r.comment}</p>
                </div>
              ))}
            </article>
          </section>
        </section>
      </main>
    </>
  );
};

export { ProviderProfile };
