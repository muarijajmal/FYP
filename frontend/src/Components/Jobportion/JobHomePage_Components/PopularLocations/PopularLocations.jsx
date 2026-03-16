import React from "react";
import { MapPin } from "lucide-react";
import "./PopularLocations.css";

const PopularLocations = () => {
  const popularLocations = [
    { city: "Faisalabad", jobs: 120 },
    { city: "Lahore", jobs: 210 },
    { city: "Karachi", jobs: 300 },
    { city: "Islamabad", jobs: 95 },
    { city: "Rawalpindi", jobs: 80 },
    { city: "Multan", jobs: 70 },
  ];
  return (
    <>
      <section className="popular-locations">
        <header className="section-header">
          <h2>Popular Locations</h2>
        </header>

        <div className="locations-grid">
          {popularLocations.map((loc, index) => (
            <button key={index} className="location-card">
              <MapPin className="location-icon" />

              <h3>{loc.city}</h3>
              <p>{loc.jobs} jobs</p>
            </button>
          ))}
        </div>
      </section>
    </>
  );
};

export { PopularLocations };
