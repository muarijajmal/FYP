import React from "react";
import { MapPin, Navigation } from "lucide-react";
import "./PopularLocations.css";
import { useNavigate } from "react-router-dom";

const PopularLocations = () => {
  const navigate = useNavigate();
  const popularLocations = [
    { location: "Samamdari Road, Four Season", jobs: 142, tag: "Popular" },
    { location: "Samamdari Road, Jahangir Kalan", jobs: 98, tag: "Active" },
    { location: "Samamdari Road, Dasoha", jobs: 115, tag: "Popular" },
    { location: "Samamdari Road, Allied Housing", jobs: 76, tag: "Active" },
    { location: "Samamdari Road, Sehgal City", jobs: 84, tag: "Premium" },
    { location: "Samamdari Road, Canal View", jobs: 62, tag: "Active" },
    { location: "Samamdari Road, Bypass", jobs: 52, tag: "Popular" },
  ];

  return (
    <section className="popular-locations">
      <div className="section-container">
        <header className="section-header">
          <div className="header-text">
            <h2>Jobs Near You</h2>
            <p>Find job opportunities in your area.</p>
          </div>
          <button
            className="map-view"
            onClick={() => navigate("/pages/contact")}
          >
            <Navigation size={16} />
            <span>View on Map</span>
          </button>
        </header>

        <div className="locations-grid">
          {popularLocations.map((loc, index) => (
            <button key={index} className="location-card">
              <div className="card-top">
                <div className="loc-icon">
                  <MapPin size={20} />
                </div>
                <span className="loc-tag">{loc.tag}</span>
              </div>
              <div className="card-body">
                <h3>{loc.location}</h3>
                <p>
                  <strong>{loc.jobs}</strong> jobs available
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export { PopularLocations };
