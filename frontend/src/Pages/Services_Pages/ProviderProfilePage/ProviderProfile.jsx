import React, { useState } from "react";
import { Link, useParams } from "react-router-dom";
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
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth());

  // Mock provider data - Refined for Elite Tier
  const provider = {
    id: providerId || "P-4829",
    name: "Sarah Johnson",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800",
    rating: 4.9,
    reviews: 324,
    experience: "5+ Years",
    completedJobs: 1240,
    location: "Executive District, Downtown",
    verified: true,
    pricePerHour: 35,
    availability: "Available Today",
    bio: "Certified environmental sanitation specialist with over 5 years of tenure in high-value residential maintenance. My methodology emphasizes surgical precision, chemical safety protocols, and absolute client discretion. Specialized in estate deep-cleans and sophisticated surface restoration.",
    skills: [
      "Bespoke Deep Cleaning",
      "Sanitary Suite Sterilization",
      "Culinary Hygiene Management",
      "High-Value Upholstery Care",
      "Corporate Environment Sync",
      "Bio-Safe Chemical Protocols",
    ],
    certifications: [
      "Masters of Housekeeping Certification",
      "Bio-Hazard & Safety Protocol Certified",
      "Elite Tier Background Clearance",
      "Advanced Surface Ethics diploma",
    ],
  };

  const reviews = [
    {
      id: 1,
      author: "Lord Julian Sterling",
      rating: 5,
      date: "Oct 14, 2023",
      comment:
        "Sarah's attention to detail is institutional. Our estate was managed with absolute precision and the turnaround time was exceptional. A true professional.",
    },
    {
      id: 2,
      author: "Vance Architecture",
      rating: 5,
      date: "Oct 12, 2023",
      comment:
        "Highly efficient sterilization for our studio floors. The utilization of non-toxic agents was a priority for us, and Sarah delivered perfectly.",
    },
    {
      id: 3,
      author: "Katherine Thorne",
      rating: 5,
      date: "Sept 28, 2023",
      comment:
        "Consistently exceptional work. The deep cleaning protocol used for our moving transition was the best I've ever commissioned.",
    },
  ];

  const gallery = [
    "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=400",
    "https://images.unsplash.com/photo-1556911220-bff31c812dba?w=400",
    "https://images.unsplash.com/photo-1584622781867-f0347ba8a78c?w=400",
    "https://images.unsplash.com/photo-1585421514738-01798e348b17?w=400",
  ];

  // Simple calendar simulation
  const daysInMonth = 30;
  const availableDays = [5, 6, 7, 12, 13, 14, 19, 20, 21, 26, 27, 28];

  return (
    <main className="elite-provider-profile">
      <div className="container">
        {/* Navigation Bar */}
        <nav className="profile-navigation">
          <Link to="/services/cleaningPage" className="back-button">
            <ArrowLeft size={18} />
            <span>Return to Operators</span>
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
          {/* LEFT COLUMN: IDENTIFICATION CARD */}
          <aside className="identity-sidebar">
            <div className="sticky-content">
              <div className="profile-image-wrap">
                <img
                  src={provider.image}
                  alt={provider.name}
                  className="main-image"
                />
                {provider.verified && (
                  <div className="elite-seal">
                    <Shield size={14} /> Elite Verified
                  </div>
                )}
              </div>

              <div className="identity-header">
                <h1>{provider.name}</h1>
                <div className="rating-row">
                  <Star className="star-filled" size={16} />
                  <span className="rating-score">{provider.rating}</span>
                  <span className="review-count">
                    ({provider.reviews} Verified Inquiries)
                  </span>
                </div>
              </div>

              <div className="identity-metrics">
                <div className="metric-row">
                  <MapPin size={16} />
                  <span>{provider.location}</span>
                </div>
                <div className="metric-row">
                  <Award size={16} />
                  <span>{provider.experience} Tenure</span>
                </div>
                <div className="metric-row status-online">
                  <Clock size={16} />
                  <span>{provider.availability}</span>
                </div>
              </div>

              <div className="price-contract">
                <div className="price-label">Hourly Protocol Rate</div>
                <div className="price-value">
                  <span className="curr">$</span>
                  {provider.pricePerHour}
                  <span className="unit">/hr</span>
                </div>
              </div>

              <div className="action-hub">
                <Link
                  to={`/services/maidbooking?provider=${provider.id}`}
                  className="btn-primary"
                >
                  Initialize Booking Protocol
                </Link>
                <button className="btn-secondary">
                  <MessageCircle size={18} /> Direct Mediation
                </button>
              </div>
            </div>
          </aside>

          {/* RIGHT COLUMN: PROFESSIONAL DOSSIER */}
          <section className="dossier-main">
            {/* Professional Summary */}
            <article className="dossier-section segment">
              <div className="section-header">
                <Zap size={20} className="text-emerald" />
                <h2>Institutional Summary</h2>
              </div>
              <p className="bio-text">{provider.bio}</p>
            </article>

            {/* Core Competencies (Stats) */}
            <div className="performance-grid">
              <div className="tile">
                <span className="num">{provider.completedJobs}+</span>
                <span className="lab">Sessions Synced</span>
              </div>
              <div className="tile">
                <span className="num">100%</span>
                <span className="lab">Reliability Tier</span>
              </div>
              <div className="tile">
                <span className="num">4.9/5</span>
                <span className="lab">Elite Rating</span>
              </div>
            </div>

            {/* Specializations Tags */}
            <article className="dossier-section">
              <h3>Core Specializations</h3>
              <div className="skill-matrix">
                {provider.skills.map((s, i) => (
                  <span key={i} className="skill-tag">
                    {s}
                  </span>
                ))}
              </div>
            </article>

            {/* Certifications Verified */}
            <article className="dossier-section">
              <h3>Institutional Credentials</h3>
              <div className="credential-stack">
                {provider.certifications.map((cert, i) => (
                  <div key={i} className="credential-item">
                    <Shield size={18} className="text-emerald" />
                    <span>{cert}</span>
                  </div>
                ))}
              </div>
            </article>

            {/* Visual Portfolio */}
            <article className="dossier-section">
              <h3>Protocol Evidence (Gallery)</h3>
              <div className="portfolio-gallery">
                {gallery.map((img, i) => (
                  <div key={i} className="gallery-frame">
                    <img src={img} alt="Work Reference" />
                  </div>
                ))}
              </div>
            </article>

            {/* Temporal Availability */}
            <article className="dossier-section calendar-segment">
              <div className="calendar-header">
                <h3>Temporal Availability</h3>
                <select
                  className="elite-select"
                  value={selectedMonth}
                  onChange={(e) => setSelectedMonth(Number(e.target.value))}
                >
                  <option value={selectedMonth}>October 2023</option>
                  <option value={selectedMonth + 1}>November 2023</option>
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
                      {available && <span className="status-dot"></span>}
                    </div>
                  );
                })}
              </div>
              <div className="calendar-legend">
                <span className="legend-item">
                  <span className="dot active"></span> Available Protocol
                </span>
                <span className="legend-item">
                  <span className="dot"></span> Committed Session
                </span>
              </div>
            </article>

            {/* Peer Reviews */}
            <article className="dossier-section">
              <div className="section-header">
                <h3>Institutional Peer Reviews</h3>
                <ThumbsUp size={18} className="text-slate" />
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
