import React from "react";
import "./TopProviders.css";
import { Star, MapPin, CheckCircle, Clock } from "lucide-react";
import { Link } from "react-router-dom";
import { FilterSidebar } from "../FilterSidebar/FilterSidebar";

const TopProviders = () => {
  const providers = [
    {
      id: 1,
      name: "Sarah Johnson",
      image:
        "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400",
      experience: "5 years experience",
      rating: 4.9,
      reviews: 324,
      pricePerHour: 25,
      availability: "Available Today",
      verified: true,
      location: "Downtown",
    },
    {
      id: 2,
      name: "Michael Chen",
      image:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400",
      experience: "7 years experience",
      rating: 4.8,
      reviews: 298,
      pricePerHour: 30,
      availability: "Available Today",
      verified: true,
      location: "Midtown",
    },
    {
      id: 3,
      name: "Emily Rodriguez",
      image:
        "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400",
      experience: "4 years experience",
      rating: 4.9,
      reviews: 412,
      pricePerHour: 28,
      availability: "Available Tomorrow",
      verified: true,
      location: "Uptown",
    },
    {
      id: 4,
      name: "David Kim",
      image:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400",
      experience: "6 years experience",
      rating: 4.7,
      reviews: 256,
      pricePerHour: 27,
      availability: "Available Today",
      verified: true,
      location: "Westside",
    },
    {
      id: 5,
      name: "Jennifer Lee",
      image:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400",
      experience: "8 years experience",
      rating: 5.0,
      reviews: 489,
      pricePerHour: 35,
      availability: "Available Today",
      verified: true,
      location: "Downtown",
    },
    {
      id: 6,
      name: "Robert Wilson",
      image:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400",
      experience: "5 years experience",
      rating: 4.8,
      reviews: 342,
      pricePerHour: 26,
      availability: "Available Tomorrow",
      verified: true,
      location: "Eastside",
    },
  ];

  return (
    <>
      <main className="providers">
        <section className="providers-container">
          {/* Header */}
          <header className="providers-header">
            <h2>Top Rated Providers</h2>
            <p>
              All our service providers are verified, experienced, and highly
              rated
            </p>
          </header>

          <section className="providers-content">
            {/* Sidebar */}
            <aside className="providers-sidebar">
              <div className="filter-box">
              <FilterSidebar/>
              </div>
            </aside>

            {/* Main Content */}
            <section className="providers-main">
              {/* Top Bar */}
              <header className="providers-topbar">
                <p>
                  Showing <span>{providers.length}</span> providers
                </p>

                <select>
                  <option>Sort by: Recommended</option>
                  <option>Highest Rated</option>
                  <option>Lowest Price</option>
                  <option>Most Reviews</option>
                </select>
              </header>

              {/* Cards */}
              <section className="providers-grid">
                {providers.map((provider) => (
                  <article key={provider.id} className="provider-card">
                    {/* Image */}
                    <figure className="provider-image">
                      <img src={provider.image} alt={provider.name} />

                      {provider.verified && (
                        <figcaption className="verified-badge">
                          <CheckCircle />
                          Verified
                        </figcaption>
                      )}
                    </figure>

                    {/* Content */}
                    <div className="provider-content">
                      <header className="provider-info">
                        <h3>{provider.name}</h3>
                        <p>{provider.experience}</p>
                      </header>

                      {/* Rating + Location */}
                      <div className="provider-meta">
                        <div className="rating">
                          <Star />
                          <span>{provider.rating}</span>
                          <span className="reviews">({provider.reviews})</span>
                        </div>

                        <div className="location">
                          <MapPin />
                          <span>{provider.location}</span>
                        </div>
                      </div>

                      {/* Availability */}
                      <div className="availability">
                        <Clock />
                        <span>{provider.availability}</span>
                      </div>

                      {/* Price */}
                      <div className="price">
                        <span className="amount">${provider.pricePerHour}</span>
                        <span className="unit">/hr</span>
                      </div>

                      {/* Buttons */}
                      <div className="provider-actions">
                        <Link to={`/cleaning/provider/${provider.id}`}>
                          <button className="btn-outline">View Profile</button>
                        </Link>

                        <Link to={`/cleaning/booking?provider=${provider.id}`}>
                          <button className="btn-primary">Book Now</button>
                        </Link>
                      </div>
                    </div>
                  </article>
                ))}
              </section>
            </section>
          </section>
        </section>
      </main>
    </>
  );
};

export { TopProviders };
