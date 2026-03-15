import React, { useState } from "react";
import {
  Search,
  MapPin,
  Filter,
  X,
  DollarSign,
  Clock,
  Briefcase,
  Calendar,
} from "lucide-react";
import "./JobFilterBar.css";
import * as Slider from "@radix-ui/react-slider";

const JobFilterBar = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [location, setLocation] = useState("");
  const [jobType, setJobType] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [salaryRange, setSalaryRange] = useState([20000, 80000]);
  const [experience, setExperience] = useState("");
  const [postedDate, setPostedDate] = useState("");

  const activeFiltersCount = [jobType, experience, postedDate, location].filter(
    Boolean,
  ).length;

  const resetFilters = () => {
    setSearchQuery("");
    setLocation("");
    setJobType("");
    setExperience("");
    setPostedDate("");
    setSalaryRange([20000, 80000]);
  };
  return (
    <>
      <section className="filterbar">
        <div className="filter-container">
          {/* SEARCH AREA */}
          <div className="search-row">
            <div className="search-input">
              <Search className="icon" />
              <input
                type="text"
                placeholder="Job title, company, or keywords..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <div className="location-select">
              <MapPin className="icon" />
              <select
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              >
                <option value="">All Locations</option>
                <option>New York</option>
                <option>Los Angeles</option>
                <option>Chicago</option>
                <option>Houston</option>
              </select>
            </div>

            <div className="jobtype-select">
              <Briefcase className="icon" />
              <select
                value={jobType}
                onChange={(e) => setJobType(e.target.value)}
              >
                <option value="">All Types</option>
                <option>Full-time</option>
                <option>Part-time</option>
                <option>Contract</option>
                <option>Shift</option>
              </select>
            </div>

            <button
              className="filter-btn"
              onClick={() => setShowFilters(!showFilters)}
            >
              <Filter size={18} />
              More Filters
              {activeFiltersCount > 0 && (
                <span className="filter-count">{activeFiltersCount}</span>
              )}
            </button>
          </div>

          {/* ACTIVE FILTER TAGS */}

          {activeFiltersCount > 0 && (
            <div className="active-filters">
              {location && (
                <span className="filter-tag">
                  Location: {location}
                  <button onClick={() => setLocation("")}>
                    <X size={12} />
                  </button>
                </span>
              )}

              {jobType && (
                <span className="filter-tag">
                  Type: {jobType}
                  <button onClick={() => setJobType("")}>
                    <X size={12} />
                  </button>
                </span>
              )}

              {experience && (
                <span className="filter-tag">
                  Experience: {experience}
                  <button onClick={() => setExperience("")}>
                    <X size={12} />
                  </button>
                </span>
              )}

              {postedDate && (
                <span className="filter-tag">
                  Posted: {postedDate}
                  <button onClick={() => setPostedDate("")}>
                    <X size={12} />
                  </button>
                </span>
              )}

              <button className="reset-link" onClick={resetFilters}>
                Reset all
              </button>
            </div>
          )}

          {/* ADVANCED FILTERS */}

          {showFilters && (
            <div className="advanced-filters">
              <div className="filters-grid">
                {/* SALARY */}
                <div className="filter-group">
                  <label>
                    <DollarSign size={16} />
                    Salary Range
                  </label>

                  <Slider.Root
                    value={salaryRange}
                    onValueChange={setSalaryRange}
                    min={10000}
                    max={150000}
                    step={5000}
                    className="slider"
                  >
                    <Slider.Track className="slider-track">
                      <Slider.Range className="slider-range" />
                    </Slider.Track>

                    <Slider.Thumb className="slider-thumb" />
                    <Slider.Thumb className="slider-thumb" />
                  </Slider.Root>

                  <div className="salary-values">
                    <span>${salaryRange[0]}</span>
                    <span>${salaryRange[1]}</span>
                  </div>
                </div>

                {/* EXPERIENCE */}
                <div className="filter-group">
                  <label>
                    <Briefcase size={16} />
                    Experience
                  </label>

                  <select
                    value={experience}
                    onChange={(e) => setExperience(e.target.value)}
                  >
                    <option value="">Any Level</option>
                    <option>Entry</option>
                    <option>Mid</option>
                    <option>Senior</option>
                  </select>
                </div>

                {/* POSTED DATE */}
                <div className="filter-group">
                  <label>
                    <Calendar size={16} />
                    Posted Date
                  </label>

                  <select
                    value={postedDate}
                    onChange={(e) => setPostedDate(e.target.value)}
                  >
                    <option value="">Any Time</option>
                    <option>Last 24 hours</option>
                    <option>Last 3 days</option>
                    <option>Last week</option>
                  </select>
                </div>

                {/* AVAILABILITY */}
                <div className="filter-group">
                  <label>
                    <Clock size={16} />
                    Availability
                  </label>

                  <div className="checkboxes">
                    <label>
                      <input type="checkbox" /> Immediate Start
                    </label>
                    <label>
                      <input type="checkbox" /> Flexible Hours
                    </label>
                    <label>
                      <input type="checkbox" /> Weekend Work
                    </label>
                  </div>
                </div>
              </div>

              <div className="filter-actions">
                <button onClick={resetFilters} className="reset-btn">
                  Reset
                </button>
                <button
                  onClick={() => setShowFilters(false)}
                  className="apply-btn"
                >
                  Apply Filters
                </button>
              </div>
            </div>
          )}

          <p className="results">
            Showing <strong>2,847 jobs</strong>
            {(searchQuery || location || jobType) && " based on your search"}
          </p>
        </div>
      </section>
    </>
  );
};

export { JobFilterBar };
