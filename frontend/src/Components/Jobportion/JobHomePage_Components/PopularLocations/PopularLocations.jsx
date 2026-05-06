import React from "react";
import { MapPin, Navigation } from "lucide-react";
import "./PopularLocations.css";

const PopularLocations = () => {
  const popularLocations = [
    { city: "DHA Phase 5", jobs: 142, tag: "Premium" },
    { city: "Gulberg III", jobs: 98, tag: "Commercial" },
    { city: "Bahria Town", jobs: 115, tag: "Residential" },
    { city: "Blue Area", jobs: 76, tag: "Office" },
    { city: "Clifton Block 4", jobs: 84, tag: "Bespoke" },
    { city: "Model Town", jobs: 62, tag: "Heritage" },
  ];

  return (
    <section className="popular-locations">
      <div className="section-container">
        <header className="section-header">
          <div className="header-text">
            <h2>Popular Locations</h2>
            <p>High-density opportunity zones within the national network.</p>
          </div>
          <button className="map-view">
            <Navigation size={16} />
            <span>Geospatial View</span>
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
                <h3>{loc.city}</h3>
                <p>
                  <strong>{loc.jobs}</strong> active mandates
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
