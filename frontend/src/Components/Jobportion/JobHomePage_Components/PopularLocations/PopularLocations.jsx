import React from "react";
import { MapPin } from "lucide-react";
import "./PopularLocations.css";

const PopularLocations = () => {
  const popularLocations = [
    { city: "Four Season", jobs: 20 },
    { city: "Sagal City", jobs: 10 },
    { city: "Canal View", jobs: 5 },
    { city: "Dasoha", jobs: 15 },
    { city: "Jahangir Kalan", jobs: 8 },
    { city: "Allied Housing", jobs: 7 },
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
