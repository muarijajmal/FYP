import React from "react";
import { useState } from "react";
import { useParams, Link } from "react-router";
import {
  Star,
  MapPin,
  Calendar,
  Package,
  MessageCircle,
  ArrowLeft,
  Shield,
} from "lucide-react";
import "./SellerProfilePage.css";
import { ProductCard } from "../../../Components/MarketplaceComponents/ProductCard/ProductCard";
const SellerProfilePage = () => {
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState("products");

  const seller = {
    id: parseInt(id || "1"),
    name: "Sarah's Pottery Studio",
    banner:
      "https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=1200",
    avatar:
      "https://images.unsplash.com/photo-1740637275380-3d0f70d84600?w=200",
    rating: 4.9,
    totalReviews: 256,
    location: "Lahore, Pakistan",
    joinDate: "January 2024",
    description:
      "Welcome to Sarah's Pottery Studio! We specialize in handcrafted ceramic pieces that blend traditional Pakistani artistry with modern design. Each piece is carefully crafted with love and attention to detail. We take pride in using only the highest quality materials and time-honored techniques passed down through generations.",
    totalProducts: 45,
    totalSales: 1234,
    responseRate: 98,
    responseTime: "Within 2 hours",
  };

  const products = [
    {
      id: 1,
      name: "Handmade Ceramic Vase",
      seller: seller.name,
      price: 4500,
      originalPrice: 6000,
      rating: 4.9,
      reviews: 127,
      image:
        "https://images.unsplash.com/photo-1656626277991-0fd06ae52d5c?w=600",
      location: seller.location,
      deliveryTime: "2-3 days",
      discount: 25,
    },
    {
      id: 2,
      name: "Traditional Clay Pot Set",
      seller: seller.name,
      price: 3200,
      rating: 4.8,
      reviews: 89,
      image:
        "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?w=600",
      location: seller.location,
      deliveryTime: "2-3 days",
    },
    {
      id: 3,
      name: "Decorative Ceramic Bowl",
      seller: seller.name,
      price: 2800,
      rating: 4.9,
      reviews: 104,
      image:
        "https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=600",
      location: seller.location,
      deliveryTime: "2-3 days",
    },
    {
      id: 4,
      name: "Handcrafted Dinner Plates",
      seller: seller.name,
      price: 5500,
      originalPrice: 7000,
      rating: 4.7,
      reviews: 76,
      image:
        "https://images.unsplash.com/photo-1593115057322-e94b77572f20?w=600",
      location: seller.location,
      deliveryTime: "2-3 days",
      discount: 21,
    },
  ];

  const reviews = [
    {
      id: 1,
      userName: "Ahmad Khan",
      userAvatar:
        "https://images.unsplash.com/photo-1758519290189-b8a631e2fc0b?w=100",
      rating: 5,
      date: "Mar 1, 2026",
      comment:
        "Excellent seller! Very responsive and products are exactly as described. The quality is outstanding.",
      productName: "Handmade Ceramic Vase",
    },
    {
      id: 2,
      userName: "Fatima Ali",
      userAvatar:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100",
      rating: 5,
      date: "Feb 28, 2026",
      comment:
        "Beautiful craftsmanship! I've ordered multiple items and they're all perfect. Highly recommend this seller.",
      productName: "Traditional Clay Pot Set",
    },
    {
      id: 3,
      userName: "Hassan Ahmed",
      userAvatar:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100",
      rating: 4,
      date: "Feb 25, 2026",
      comment:
        "Good quality products and fast delivery. Will definitely order again!",
      productName: "Decorative Ceramic Bowl",
    },
  ];
  return (
    <>
      <div className="seller-profile-page">
        {/* Back Button */}
        <section className="profile-header">
          <div className="profile-header-container">
            <Link to="/market/markethomepage" className="back-link">
              <ArrowLeft className="back-icon" />
              Back to Marketplace
            </Link>
          </div>
        </section>

        {/* Seller Banner & Profile */}
        <section className="profile-banner-section">
          <div className="profile-container">
            {/* Banner */}
            <div className="banner-wrapper">
              <img
                src={seller.banner}
                alt={`${seller.name} banner`}
                className="banner-image"
              />
              <div className="banner-overlay"></div>
            </div>

            {/* Profile Info */}
            <div className="profile-info-wrapper">
              <div className="profile-info-content">
                {/* Avatar */}
                <div className="avatar-wrapper">
                  <img
                    src={seller.avatar}
                    alt={seller.name}
                    className="avatar-image"
                  />
                  <div className="avatar-badge">
                    <Shield className="badge-icon" />
                  </div>
                </div>

                {/* Info */}
                <div className="seller-info">
                  <h1 className="seller-name">{seller.name}</h1>

                  <div className="seller-details">
                    <div className="rating-wrapper">
                      <div className="stars-container">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`star-icon ${
                              i < Math.floor(seller.rating)
                                ? "star-filled"
                                : "star-empty"
                            }`}
                          />
                        ))}
                      </div>
                      <span className="rating-value">{seller.rating}</span>
                      <span className="reviews-count">
                        ({seller.totalReviews} reviews)
                      </span>
                    </div>

                    <div className="location-wrapper">
                      <MapPin className="location-icon" />
                      <span>{seller.location}</span>
                    </div>

                    <div className="date-wrapper">
                      <Calendar className="date-icon" />
                      <span>Joined {seller.joinDate}</span>
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="seller-stats">
                    <div className="stat-item">
                      <div className="stat-value">{seller.totalProducts}</div>
                      <div className="stat-label">Products</div>
                    </div>
                    <div className="stat-item">
                      <div className="stat-value">{seller.totalSales}</div>
                      <div className="stat-label">Sales</div>
                    </div>
                    <div className="stat-item">
                      <div className="stat-value">{seller.responseRate}%</div>
                      <div className="stat-label">Response Rate</div>
                    </div>
                    <div className="stat-item">
                      <div className="stat-value">{seller.responseTime}</div>
                      <div className="stat-label">Response Time</div>
                    </div>
                  </div>
                </div>

                {/* Contact Button */}
                <div className="contact-wrapper">
                  <button className="contact-button">
                    <MessageCircle className="contact-icon" />
                    Contact Seller
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Tabs */}
        <section className="profile-tabs-section">
          <div className="profile-container">
            <div className="tabs-wrapper">
              <div className="tabs-header">
                {["products", "reviews", "about"].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`tab-button ${activeTab === tab ? "tab-button-active" : ""}`}
                  >
                    {tab === "products" && (
                      <span className="tab-label">
                        <Package className="tab-icon" />
                        Products ({seller.totalProducts})
                      </span>
                    )}
                    {tab === "reviews" && `Reviews (${seller.totalReviews})`}
                    {tab === "about" && "About Shop"}
                    {activeTab === tab && (
                      <div className="tab-active-indicator"></div>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Tab Content */}
            {activeTab === "products" && (
              <div className="products-tab">
                <div className="products-grid">
                  {products.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              </div>
            )}

            {activeTab === "reviews" && (
              <div className="reviews-tab">
                {reviews.map((review) => (
                  <div key={review.id} className="review-card">
                    <div className="review-content">
                      <img
                        src={review.userAvatar}
                        alt={review.userName}
                        className="review-avatar"
                      />

                      <div className="review-details">
                        <div className="review-header">
                          <div>
                            <h4 className="review-user-name">
                              {review.userName}
                            </h4>
                            <p className="review-product">
                              Purchased: {review.productName}
                            </p>
                          </div>
                          <span className="review-date">{review.date}</span>
                        </div>

                        <div className="review-stars">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`review-star ${
                                i < review.rating
                                  ? "review-star-filled"
                                  : "review-star-empty"
                              }`}
                            />
                          ))}
                        </div>

                        <p className="review-comment">{review.comment}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === "about" && (
              <div className="about-tab">
                <div className="about-card">
                  <h3 className="about-title">About Our Shop</h3>
                  <p className="about-description">{seller.description}</p>

                  <div className="about-grid">
                    <div className="about-commitment">
                      <h4 className="commitment-title">Our Commitment</h4>
                      <ul className="commitment-list">
                        <li className="commitment-item">
                          <span className="commitment-check">✓</span>
                          100% Handmade products
                        </li>
                        <li className="commitment-item">
                          <span className="commitment-check">✓</span>
                          Quality guaranteed
                        </li>
                        <li className="commitment-item">
                          <span className="commitment-check">✓</span>
                          Fast and secure delivery
                        </li>
                        <li className="commitment-item">
                          <span className="commitment-check">✓</span>
                          Responsive customer support
                        </li>
                      </ul>
                    </div>

                    <div className="about-policies">
                      <h4 className="policies-title">Shop Policies</h4>
                      <ul className="policies-list">
                        <li className="policies-item">
                          <span className="policies-check">✓</span>7 days return
                          policy
                        </li>
                        <li className="policies-item">
                          <span className="policies-check">✓</span>
                          Cash on delivery available
                        </li>
                        <li className="policies-item">
                          <span className="policies-check">✓</span>
                          Custom orders accepted
                        </li>
                        <li className="policies-item">
                          <span className="policies-check">✓</span>
                          Secure packaging
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>
      </div>
    </>
  );
};

export { SellerProfilePage };
