import React, { useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Star,
  MapPin,
  CheckCircle,
  Calendar,
  Clock,
  Shield,
  MessageCircle,
  Award,
  Zap,
  MoreVertical,
  ThumbsUp,
  Share2,
} from "lucide-react";
import "./ProviderProfile.css";

const ProviderProfile = () => {
  const { providerId } = useParams();
  const location = useLocation();
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth());

  const passedProvider = location.state?.provider;

  const provider = passedProvider || {
    id: providerId || "1",
    name: "Sara Ali",
    exp: "5 Years",
    rating: 4.9,
    reviews: 324,
    price: "250",
    loc: "Samamdari Road, Four Season",
    img: "/imges/avatar.avif",
    verified: true,
    availability: "Available Today",
    bio: "Professional cleaning expert with 5+ years of experience. I clean homes and offices with care and attention to detail.",
  };

  // Skills data
  const skills = provider.skills || [
    "Home Deep Cleaning",
    "Kitchen Cleaning",
    "Bathroom Cleaning",
    "Sofa & Carpet Cleaning",
  ];

  // Certifications data
  const certifications = provider.certifications || [
    "Professional Cleaning Certified",
    "Background Check Done",
    "Safety Training Completed",
  ];

  // Reviews data
  const reviews = [
    {
      id: 1,
      author: "Ali Raza",
      rating: 5,
      date: "Oct 14, 2024",
      comment: "Very professional and thorough cleaning. Will hire again!",
    },
    {
      id: 2,
      author: "Fatima Khan",
      rating: 5,
      date: "Oct 12, 2024",
      comment: "Excellent service. My home looks spotless. Highly recommended.",
    },
    {
      id: 3,
      author: "Usman Chaudhry",
      rating: 5,
      date: "Sept 28, 2024",
      comment:
        "Best cleaning service I've ever used. Very happy with the work.",
    },
  ];

  // Gallery images
  const gallery = [
    "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=400",
    "https://images.unsplash.com/photo-1556911220-bff31c812dba?w=400",
    "https://images.unsplash.com/photo-1584622781867-f0347ba8a78c?w=400",
    "https://images.unsplash.com/photo-1585421514738-01798e348b17?w=400",
  ];

  // Calendar data
  const daysInMonth = 30;
  const availableDays = [5, 6, 7, 12, 13, 14, 19, 20, 21, 26, 27, 28];

  return (
    <main className="elite-provider-profile">
      <div className="container">
        {/* Navigation Bar */}
        <nav className="profile-navigation">
          <Link to="/services/cleaningPage" className="back-button">
            <ArrowLeft size={18} />
            <span>Back to Providers</span>
          </Link>
          <div className="nav-actions">
            <button className="icon-btn">
              <Share2 size={18} />
            </button>
            <button className="icon-btn">
              <MoreVertical size={18} />
            </button>
          </div>
        </nav>

        <div className="profile-grid">
          {/* LEFT COLUMN: PROVIDER INFO CARD */}
          <aside className="identity-sidebar">
            <div className="sticky-content">
              <div className="profile-image-wrap">
                <img
                  src={provider.img}
                  alt={provider.name}
                  className="main-image"
                />
                {provider.verified && (
                  <div className="elite-seal">
                    <Shield size={14} /> Verified Professional
                  </div>
                )}
              </div>

              <div className="identity-header">
                <h1>{provider.name}</h1>
                <div className="rating-row">
                  <Star className="star-filled" size={16} />
                  <span className="rating-score">{provider.rating}</span>
                  <span className="review-count">
                    ({provider.reviews} Reviews)
                  </span>
                </div>
              </div>

              <div className="identity-metrics">
                <div className="metric-row">
                  <MapPin size={16} />
                  <span>{provider.loc || "Samamdari Road"}</span>
                </div>
                <div className="metric-row">
                  <Award size={16} />
                  <span>{provider.exp || "5+ Years"} Experience</span>
                </div>
                <div className="metric-row status-online">
                  <Clock size={16} />
                  <span>{provider.availability || "Available Today"}</span>
                </div>
              </div>

              <div className="price-contract">
                <div className="price-label">Hourly Rate</div>
                <div className="price-value">
                  <span className="curr">PKR</span>
                  {provider.price || "250"}
                  <span className="unit">/hour</span>
                </div>
              </div>

              <div className="action-hub">
                <Link
                  to={`/services/maidbooking?provider=${provider.id}`}
                  className="btn-primary"
                >
                  Book This Provider
                </Link>
                <button className="btn-secondary">
                  <MessageCircle size={18} /> Send Message
                </button>
              </div>
            </div>
          </aside>

          {/* RIGHT COLUMN: DETAILS */}
          <section className="dossier-main">
            {/* About Section */}
            <article className="dossier-section segment">
              <div className="section-header">
                <Zap size={20} className="text-emerald" />
                <h2>About {provider.name}</h2>
              </div>
              <p className="bio-text">{provider.bio}</p>
            </article>

            {/* Stats Cards */}
            <div className="performance-grid">
              <div className="tile">
                <span className="num">{provider.completedJobs || 500}+</span>
                <span className="lab">Jobs Done</span>
              </div>
              <div className="tile">
                <span className="num">{provider.rating || 4.9}</span>
                <span className="lab">Customer Rating</span>
              </div>
              <div className="tile">
                <span className="num">{provider.reviews || 300}+</span>
                <span className="lab">Happy Customers</span>
              </div>
            </div>

            {/* Skills Section */}
            <article className="dossier-section">
              <h3>Skills & Services</h3>
              <div className="skill-matrix">
                {Array.isArray(skills) &&
                  skills.map((s, i) => (
                    <span key={i} className="skill-tag">
                      {s}
                    </span>
                  ))}
              </div>
            </article>

            {/* Certifications Section */}
            <article className="dossier-section">
              <h3>Certifications</h3>
              <div className="credential-stack">
                {Array.isArray(certifications) &&
                  certifications.map((cert, i) => (
                    <div key={i} className="credential-item">
                      <Shield size={18} className="text-emerald" />
                      <span>{cert}</span>
                    </div>
                  ))}
              </div>
            </article>

            {/* Work Gallery */}
            <article className="dossier-section">
              <h3>Work Gallery</h3>
              <div className="portfolio-gallery">
                {gallery.map((img, i) => (
                  <div key={i} className="gallery-frame">
                    <img src={img} alt="Work sample" />
                  </div>
                ))}
              </div>
            </article>

            {/* Available Dates Calendar */}
            <article className="dossier-section calendar-segment">
              <div className="calendar-header">
                <h3>Available Dates</h3>
                <select
                  className="elite-select"
                  value={selectedMonth}
                  onChange={(e) => setSelectedMonth(Number(e.target.value))}
                >
                  <option value={new Date().getMonth()}>
                    {new Date().toLocaleString("default", { month: "long" })}{" "}
                    2024
                  </option>
                  <option value={new Date().getMonth() + 1}>
                    {new Date(
                      new Date().setMonth(new Date().getMonth() + 1),
                    ).toLocaleString("default", { month: "long" })}{" "}
                    2024
                  </option>
                </select>
              </div>

              <div className="calendar-grid">
                {Array.from({ length: daysInMonth }).map((_, i) => {
                  const day = i + 1;
                  const available = availableDays.includes(day);
                  return (
                    <div
                      key={day}
                      className={`calendar-day ${available ? "active" : ""}`}
                    >
                      <span className="day-num">{day}</span>
                    </div>
                  );
                })}
              </div>
              <div className="calendar-legend">
                <span className="legend-item">
                  <span className="dot active"></span> Available
                </span>
                <span className="legend-item">
                  <span className="dot"></span> Booked
                </span>
              </div>
            </article>

            {/* Customer Reviews */}
            <article className="dossier-section">
              <div className="section-header">
                <h3>Customer Reviews</h3>
                <ThumbsUp size={18} />
              </div>
              <div className="review-scroll">
                {reviews.map((r) => (
                  <div key={r.id} className="elite-review-card">
                    <div className="review-meta">
                      <div className="reviewer">
                        <strong>{r.author}</strong>
                        <span className="date">{r.date}</span>
                      </div>
                      <div className="stars">
                        {Array.from({ length: r.rating }).map((_, i) => (
                          <Star key={i} size={14} className="star-filled" />
                        ))}
                      </div>
                    </div>
                    <p className="comment">"{r.comment}"</p>
                  </div>
                ))}
              </div>
            </article>
          </section>
        </div>
      </div>
    </main>
  );
};

export { ProviderProfile };
