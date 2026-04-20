import React from "react";

import { Heart, ShoppingCart, Star, MapPin, Truck } from "lucide-react";
import { Link } from "react-router";
import { useState } from "react";
import "./ProductCard.css";

const ProductCard = ({
  product,
  onAddToCart,
  onToggleWishlist,
  isInWishlist,
  isInCart,
}) => {
  const [imageError, setImageError] = useState(false);

  const handleImageError = () => {
    setImageError(true);
  };
  return (
    <>
      <div className="product-card">
        <Link
          to={`/marketplace/product/${product.id}`}
          className="product-link"
        >
          {/* Product Image */}
          <div className="product-image-wrapper">
            {imageError ? (
              <div className="fallback-image">
                <span className="fallback-text">{product.name.charAt(0)}</span>
              </div>
            ) : (
              <img
                src={product.image}
                alt={product.name}
                className="product-image"
                onError={handleImageError}
              />
            )}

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
              className={`wishlist-button ${isInWishlist ? "wishlist-button-active" : ""}`}
            >
              <Heart
                className={`wishlist-icon ${isInWishlist ? "wishlist-icon-active" : ""}`}
              />
            </button>
          </div>
        </Link>

        {/* Product Info */}
        <div className="product-info">
          <Link
            to={`/marketplace/product/${product.id}`}
            className="product-name-link"
          >
            <h3 className="product-name">{product.name}</h3>
          </Link>

          <p className="product-seller">{product.seller}</p>

          {/* Rating */}
          <div className="rating-wrapper">
            <div className="stars-wrapper">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`star-icon ${
                    i < Math.floor(product.rating)
                      ? "star-icon-filled"
                      : "star-icon-empty"
                  }`}
                />
              ))}
            </div>
            <span className="rating-value">{product.rating}</span>
            <span className="review-count">({product.reviews})</span>
          </div>

          {/* Location & Delivery */}
          <div className="location-delivery">
            <div className="location">
              <MapPin className="location-icon" />
              <span>{product.location}</span>
            </div>
            <div className="delivery">
              <Truck className="delivery-icon" />
              <span>{product.deliveryTime}</span>
            </div>
          </div>

          {/* Price & Actions */}
          <div className="price-actions">
            <div className="price-wrapper">
              <div className="current-price">
                <span className="price-amount">
                  PKR {product.price.toLocaleString()}
                </span>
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

export { ProductCard };
