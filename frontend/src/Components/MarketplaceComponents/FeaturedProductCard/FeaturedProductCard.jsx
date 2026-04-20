import React from "react";
import { useState } from "react";
import { Heart, ShoppingCart, Star, TrendingUp } from "lucide-react";
import { Link } from "react-router";
import "./FeaturedProductCard.css";

const FeaturedProductCard = ({
  product,
  onAddToCart,
  onToggleWishlist,
  isInWishlist,
  isInCart,
}) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  return (
    <>
      <div className="featured-product-card">
        <Link
          to={`/marketplace/product/${product.id}`}
          className="product-link"
        >
          {/* Product Image Section */}
          <div className="product-image-wrapper">
            {!imageLoaded && <div className="image-loader" />}
            <img
              src={product.image}
              alt={product.name}
              className={`product-image ${imageLoaded ? "image-loaded" : "image-hidden"}`}
              onLoad={() => setImageLoaded(true)}
            />

            {/* Featured Badge */}
            <div className="featured-badge">
              <TrendingUp className="badge-icon" />
              FEATURED
            </div>

            {/* Discount Badge */}
            {product.discount && (
              <div className="discount-badge">{product.discount}% OFF</div>
            )}

            {/* Wishlist Button */}
            <button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                onToggleWishlist?.(product.id);
              }}
              className={`wishlist-button ${isInWishlist ? "wishlist-active" : ""}`}
            >
              <Heart
                className={`heart-icon ${isInWishlist ? "heart-filled" : ""}`}
              />
            </button>

            {/* Quick View Overlay */}
            <div className="quick-view-overlay">
              <span className="quick-view-text">Quick View</span>
            </div>
          </div>
        </Link>

        {/* Product Info Section */}
        <div className="product-info">
          <Link
            to={`/marketplace/product/${product.id}`}
            className="product-title-link"
          >
            <h3 className="product-title">{product.name}</h3>
          </Link>

          <p className="product-seller">{product.seller}</p>

          {/* Rating Section */}
          <div className="rating-container">
            <div className="stars-container">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`star-icon ${
                    i < Math.floor(product.rating)
                      ? "star-filled"
                      : "star-empty"
                  }`}
                />
              ))}
            </div>
            <span className="rating-value">{product.rating}</span>
            <span className="reviews-count">({product.reviews} reviews)</span>
          </div>

          {/* Price & Actions */}
          <div className="price-actions">
            <div className="price-container">
              <div className="current-price">
                PKR {product.price.toLocaleString()}
              </div>
              {product.originalPrice && (
                <span className="original-price">
                  PKR {product.originalPrice.toLocaleString()}
                </span>
              )}
            </div>

            <button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                onAddToCart?.(product.id);
              }}
              className={`cart-button ${isInCart ? "cart-button-active" : ""}`}
            >
              <ShoppingCart className="cart-icon" />
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export { FeaturedProductCard };
