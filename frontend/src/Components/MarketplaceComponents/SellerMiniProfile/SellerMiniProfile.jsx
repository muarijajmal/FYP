import React from "react";
import { Store, Star, MapPin, MessageCircle } from "lucide-react";
import { Link } from "react-router";
import "./SellerMiniProfile.css";

const SellerMiniProfile = ({ seller }) => {
  return (
    <>
      <div className="seller-mini-profile">
        <div className="seller-header">
          <div className="seller-avatar-wrapper">
            <img
              src={seller.avatar}
              alt={seller.name}
              className="seller-avatar"
            />
            <div className="seller-online-status"></div>
          </div>

          <div className="seller-info">
            <Link
              to={`/marketplace/seller/${seller.id}`}
              className="seller-name"
            >
              {seller.name}
            </Link>

            <div className="seller-rating">
              <div className="seller-rating-stars">
                <Star className="rating-star-filled" />
                <span className="rating-value">{seller.rating}</span>
              </div>
              <span className="rating-reviews">
                ({seller.totalReviews} reviews)
              </span>
            </div>
          </div>
        </div>

        <div className="seller-details">
          <div className="seller-location">
            <MapPin className="detail-icon" />
            <span>{seller.location}</span>
          </div>

          <div className="seller-stats">
            <Store className="detail-icon" />
            <span>{seller.totalProducts} products</span>
            <span className="stat-separator">•</span>
            <span>Joined {seller.joinDate}</span>
          </div>
        </div>

        <div className="seller-response-stats">
          <div className="stat-item">
            <div className="stat-value">{seller.responseRate}%</div>
            <div className="stat-label">Response Rate</div>
          </div>
          <div className="stat-item stat-item-border">
            <div className="stat-value">{seller.responseTime}</div>
            <div className="stat-label">Response Time</div>
          </div>
        </div>

        <div className="seller-actions">
          <Link
            to={`/marketplace/seller/${seller.id}`}
            className="visit-store-btn"
          >
            Visit Store
          </Link>
          <button className="chat-btn">
            <MessageCircle className="chat-icon" />
            <span>Chat</span>
          </button>
        </div>
      </div>
    </>
  );
};

export { SellerMiniProfile };
