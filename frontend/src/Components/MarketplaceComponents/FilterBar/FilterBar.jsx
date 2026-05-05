import React, { useState } from "react";
import { SlidersHorizontal, X, ChevronDown } from "lucide-react";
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
    <div className="elite-filter-bar shadow-sm">
      <div className="filter-container">
        <div className="filter-main-row">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`filter-toggle-btn ${showFilters || hasActiveFilters ? "active" : ""}`}
            aria-expanded={showFilters}
          >
            <SlidersHorizontal size={18} />
            <span>Advanced Filters</span>
            {hasActiveFilters && <span className="active-dot"></span>}
          </button>

          <div className="sort-control">
            <span className="sort-lbl">Sort by</span>
            <div className="select-wrapper">
              <select
                value={filters.sortBy}
                onChange={(e) => handleFilterUpdate("sortBy", e.target.value)}
                className="elite-select"
              >
                <option value="popular">Popularity</option>
                <option value="newest">Newest Arrivals</option>
                <option value="price-low">Price: Lowest</option>
                <option value="price-high">Price: Highest</option>
                <option value="rating">Top Rated</option>
              </select>
              <ChevronDown className="select-arrow" size={14} />
            </div>
          </div>
        </div>

        <div className={`filter-expandable ${showFilters ? "open" : ""}`}>
          <div className="filter-grid">
            {/* Category */}
            <div className="filter-col">
              <label>Pest Category</label>
              <div className="select-wrapper">
                <select
                  value={filters.category}
                  onChange={(e) =>
                    handleFilterUpdate("category", e.target.value)
                  }
                  className="elite-select"
                >
                  <option value="all">All Specialties</option>
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.name}
                    </option>
                  ))}
                </select>
                <ChevronDown className="select-arrow" size={14} />
              </div>
            </div>

            {/* Price */}
            <div className="filter-col price-col">
              <label>
                Budget (PKR 0 - {filters.priceRange[1].toLocaleString()})
              </label>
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
                className="elite-range"
              />
            </div>

            {/* Rating */}
            <div className="filter-col">
              <label>Customer Rating</label>
              <div className="select-wrapper">
                <select
                  value={filters.rating}
                  onChange={(e) =>
                    handleFilterUpdate("rating", parseInt(e.target.value))
                  }
                  className="elite-select"
                >
                  <option value="0">Review Status (All)</option>
                  <option value="4">Highly Rated (4+)</option>
                  <option value="4.5">Exceptional (4.5+)</option>
                </select>
                <ChevronDown className="select-arrow" size={14} />
              </div>
            </div>

            {/* Location */}
            <div className="filter-col">
              <label>Regional Office</label>
              <div className="select-wrapper">
                <select
                  value={filters.location}
                  onChange={(e) =>
                    handleFilterUpdate("location", e.target.value)
                  }
                  className="elite-select"
                >
                  <option value="all">Across Pakistan</option>
                  <option value="lahore">Lahore Hub</option>
                  <option value="karachi">Karachi Hub</option>
                  <option value="islamabad">Islamabad Capital</option>
                </select>
                <ChevronDown className="select-arrow" size={14} />
              </div>
            </div>
          </div>

          <div className="filter-actions">
            {hasActiveFilters && (
              <button onClick={resetFilters} className="clear-filters-btn">
                <X size={14} />
                Reset Deployment Filters
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export { FilterBar };
