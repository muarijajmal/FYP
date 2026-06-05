import React, { useState, useMemo } from "react";
import "./CleaningServices.css";
import {
  Search,
  MapPin,
  Sparkles,
  Filter,
  ArrowRight,
  ChevronRight,
  Star,
  CheckCircle,
  Clock,
  ArrowLeft,
} from "lucide-react";
import { Link } from "react-router-dom";
import { cleaningServicesData } from "../CleaningPage/cleaningServicesData";

const CleaningServices = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = [
    "All",
    ...new Set(cleaningServicesData.map((s) => s.category)),
  ];

  const filteredServices = useMemo(() => {
    return cleaningServicesData.filter((service) => {
      const matchesSearch =
        service.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        service.shortDesc.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory =
        selectedCategory === "All" || service.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);
  return (
    <>
      <main className="cleaning-services-main">
        {/* Search Header */}
        <section className="services-hero">
          <div className="container">
            <Link to="/services/cleaningPage" className="back-link">
              <ArrowLeft size={18} /> Back to Cleaning OverView
            </Link>
            <div className="content-wrap">
              <span className="mini-badge">Professional Cleaning Services</span>
              <h1>
                Find the right
                <span className="text-emerald"> Cleaning Service</span> for you
              </h1>
              <p>
                From deep home cleaning to office hygiene, we have expert
                professionals ready to help you.
              </p>

              <div className="search-bar-wrap">
                <div className="search-input">
                  <Search size={20} className="text-slate" />
                  <input
                    type="text"
                    placeholder="Search for a service (e.g. Sofa, Deep Clean...)"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                <button className="search-confirm-btn">Search Now</button>
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section className="services-listing">
          <div className="container">
            <div className="page-layout">
              {/* Filter Sidebar */}
              <aside className="filter-sidebar">
                <div className="sticky-sidebar">
                  <h3>
                    <Filter size={18} /> Categories
                  </h3>
                  <div className="category-list">
                    {categories.map((cat) => (
                      <button
                        key={cat}
                        className={`cat-btn ${selectedCategory === cat ? "active" : ""}`}
                        onClick={() => setSelectedCategory(cat)}
                      >
                        {cat}
                        <ChevronRight size={14} className="arrow" />
                      </button>
                    ))}
                  </div>

                  <div className="help-box">
                    <h4>Need Help?</h4>
                    <p>
                      Our support team is available 24/7 if you need help
                      choosing a service.
                    </p>
                    <Link to="/pages/contact">Contact Support</Link>
                  </div>
                </div>
              </aside>

              {/* Services Grid */}
              <div className="services-grid-wrap">
                <div className="grid-header">
                  <h2>
                    {selectedCategory} Services ({filteredServices.length})
                  </h2>
                </div>

                <div className="services-grid">
                  {filteredServices.map((service) => (
                    <article key={service.id} className="service-simple-card">
                      <div className="image-wrap">
                        <img src={service.image} alt={service.title} />
                        <span className="price-tag">Rs. {service.price}</span>
                      </div>
                      <div className="info-wrap">
                        <div className="cat-label">{service.category}</div>
                        <h3>{service.title}</h3>
                        <p>{service.shortDesc}</p>

                        <div className="card-footer">
                          <Link
                            to={`/services/cleaning/service/${service.id}`}
                            className="view-detail-btn"
                          >
                            View Details <ArrowRight size={16} />
                          </Link>
                        </div>
                      </div>
                    </article>
                  ))}

                  {filteredServices.length === 0 && (
                    <div className="no-results">
                      <img
                        src="https://cdni.iconscout.com/illustration/premium/thumb/no-search-found-not-found-illustration-download-in-svg-png-gif-formats-4835694-4026330.png"
                        alt="No result"
                      />
                      <h3>No services found</h3>
                      <p>
                        Try searching for something else or change the category.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Trust Section */}
        <section className="cleaning-trust">
          <div className="container">
            <div className="trust-grid">
              <div className="trust-item">
                <CheckCircle size={32} className="text-emerald" />
                <h4>Verified Professionals</h4>
                <p>All our cleaners are background checked and well trained.</p>
              </div>
              <div className="trust-item">
                <Star size={32} className="text-emerald" />
                <h4>Top Rated Service</h4>
                <p>We have served over 10,000 happy customers this year.</p>
              </div>
              <div className="trust-item">
                <Clock size={32} className="text-emerald" />
                <h4>Flexible Timing</h4>
                <p>Book a slot that is convenient for you, even on weekends.</p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
};

export { CleaningServices };
