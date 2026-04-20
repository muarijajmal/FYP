import React from "react";
import { useState } from "react";
import { SlidersHorizontal, X } from "lucide-react";
import "./FilterBar.css";

const FilterBar = ({ onFilterChange, categories }) => {
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    category: "all",
    priceRange: [0, 100000],
    rating: 0,
    location: "all",
    deliveryOption: "all",
    sortBy: "popular",
  });

  const handleFilterUpdate = (key, value) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const resetFilters = () => {
    const defaultFilters = {
      category: "all",
      priceRange: [0, 100000],
      rating: 0,
      location: "all",
      deliveryOption: "all",
      sortBy: "popular",
    };
    setFilters(defaultFilters);
    onFilterChange(defaultFilters);
  };

  const hasActiveFilters =
    filters.category !== "all" ||
    filters.priceRange[0] !== 0 ||
    filters.priceRange[1] !== 100000 ||
    filters.rating !== 0 ||
    filters.location !== "all" ||
    filters.deliveryOption !== "all";
  return (
    <>
      <div className="filter-bar">
        <div className="filter-bar-container">
          <div className="filter-bar-header">
            {/* Mobile Filter Toggle */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="mobile-filter-toggle"
            >
              <SlidersHorizontal className="toggle-icon" />
              <span>Filters</span>
              {hasActiveFilters && <span className="active-indicator"></span>}
            </button>

            {/* Sort By */}
            <div className="sort-by-container">
              <label className="sort-by-label">Sort by:</label>
              <select
                value={filters.sortBy}
                onChange={(e) => handleFilterUpdate("sortBy", e.target.value)}
                className="sort-by-select"
              >
                <option value="popular">Most Popular</option>
                <option value="newest">Newest First</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>
          </div>

          {/* Desktop Filters / Mobile Dropdown */}
          <div
            className={`filters-dropdown ${showFilters ? "filters-dropdown-open" : ""}`}
          >
            <div className="filters-grid">
              {/* Category Filter */}
              <div className="filter-group">
                <label className="filter-label">Category</label>
                <select
                  value={filters.category}
                  onChange={(e) =>
                    handleFilterUpdate("category", e.target.value)
                  }
                  className="filter-select"
                >
                  <option value="all">All Categories</option>
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Price Range */}
              <div className="filter-group">
                <label className="filter-label">Price Range (PKR)</label>
                <div className="price-range-container">
                  <input
                    type="range"
                    min="0"
                    max="100000"
                    step="1000"
                    value={filters.priceRange[1]}
                    onChange={(e) =>
                      handleFilterUpdate("priceRange", [
                        0,
                        parseInt(e.target.value),
                      ])
                    }
                    className="price-slider"
                  />
                  <div className="price-labels">
                    <span>PKR 0</span>
                    <span>PKR {filters.priceRange[1].toLocaleString()}</span>
                  </div>
                </div>
              </div>

              {/* Rating Filter */}
              <div className="filter-group">
                <label className="filter-label">Min Rating</label>
                <select
                  value={filters.rating}
                  onChange={(e) =>
                    handleFilterUpdate("rating", parseInt(e.target.value))
                  }
                  className="filter-select"
                >
                  <option value="0">All Ratings</option>
                  <option value="4">4★ & above</option>
                  <option value="4.5">4.5★ & above</option>
                </select>
              </div>

              {/* Location Filter */}
              <div className="filter-group">
                <label className="filter-label">Location</label>
                <select
                  value={filters.location}
                  onChange={(e) =>
                    handleFilterUpdate("location", e.target.value)
                  }
                  className="filter-select"
                >
                  <option value="all">All Locations</option>
                  <option value="lahore">Lahore</option>
                  <option value="karachi">Karachi</option>
                  <option value="islamabad">Islamabad</option>
                  <option value="rawalpindi">Rawalpindi</option>
                  <option value="faisalabad">Faisalabad</option>
                </select>
              </div>

              {/* Delivery Options */}
              <div className="filter-group">
                <label className="filter-label">Delivery</label>
                <select
                  value={filters.deliveryOption}
                  onChange={(e) =>
                    handleFilterUpdate("deliveryOption", e.target.value)
                  }
                  className="filter-select"
                >
                  <option value="all">All Options</option>
                  <option value="fast">Fast Delivery</option>
                  <option value="free">Free Delivery</option>
                  <option value="cod">Cash on Delivery</option>
                </select>
              </div>
            </div>

            {/* Reset Filters */}
            {hasActiveFilters && (
              <button onClick={resetFilters} className="reset-filters-btn">
                <X className="reset-icon" />
                Clear all filters
              </button>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export { FilterBar };
