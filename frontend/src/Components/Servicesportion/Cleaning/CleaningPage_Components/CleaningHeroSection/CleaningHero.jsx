import React, { useState } from "react";
import { Sparkles, Search, MapPin, Calendar } from "lucide-react";
import "./CleaningHero.css"

const CleaningHero = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [location, setLocation] = useState("");
  const [selectedDate, setSelectedDate] = useState("");

  const handleSearch = () => {
    console.log({
      searchQuery,
      location,
      selectedDate,
    });
  };

  return (
    <>
      <main className="hero">
        <section className="hero_container">
          {/* Heading */}
          <header className="hero__header">
            <div className="hero_title">
              <Sparkles className="hero__icon" />
              <h1>Professional & Verified Cleaning Services</h1>
            </div>
            <p className="hero__subtitle">at Your Doorstep</p>
          </header>

          {/* Search Form */}
          <section className="hero__search">
            <form className="search-form" onSubmit={(e) => e.preventDefault()}>
              {/* Service */}
              <div className="form-group">
                <label>Service Type</label>
                <div className="input-wrapper">
                  <Search className="input-icon" />
                  <input
                    type="text"
                    placeholder="Search services..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
              </div>

              {/* Location */}
              <div className="form-group">
                <label>Location</label>
                <div className="input-wrapper">
                  <MapPin className="input-icon" />
                  <input
                    type="text"
                    placeholder="Enter location..."
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                  />
                </div>
              </div>

              {/* Date */}
              <div className="form-group">
                <label>Date</label>
                <div className="input-wrapper">
                  <Calendar className="input-icon" />
                  <input
                    type="date"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    min={new Date().toISOString().split("T")[0]}
                  />
                </div>
              </div>

              {/* Button */}
              <div className="form-group button-group">
                <button type="button" onClick={handleSearch}>
                  <Search />
                  Book Now
                </button>
              </div>
            </form>
          </section>
        </section>
      </main>
    </>
  );
};

export { CleaningHero };
