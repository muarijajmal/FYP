import React, { useState } from "react";
import { Heart, ShoppingCart, Star, MapPin, Truck } from "lucide-react";
import { Link } from "react-router-dom";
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
    <article className="elite-product-card shadow-sm">
      <Link
        to={`/marketplace/product/${product.id}`}
        className="product-image-link"
      >
        <div className="product-image-container">
          {imageError ? (
            <div className="product-fallback-image">
              <span className="fallback-text">{product.name.charAt(0)}</span>
            </div>
          ) : (
            <img
              src={product.image}
              alt={product.name}
              className="product-main-image"
              onError={handleImageError}
              loading="lazy"
            />
          )}

          {/* Badges */}
          <div className="product-badges">
            {product.discount && (
              <span className="badge-discount">{product.discount}% OFF</span>
            )}
            {product.newArrival && <span className="badge-new">NEW</span>}
            {product.bestSeller && (
              <span className="badge-bestseller">BEST SELLER</span>
            )}
          </div>

          {/* Wishlist Button */}
          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onToggleWishlist?.(product.id);
            }}
            className={`elite-wishlist-btn ${isInWishlist ? "active" : ""}`}
            aria-label="Save to Wishlist"
          >
            <Heart
              className={`heart-icon ${isInWishlist ? "filled" : ""}`}
              size={18}
            />
          </button>
        </div>
      </Link>

      <div className="product-details">
        <div className="product-meta">
          <div className="product-rating">
            <Star className="star-filled" size={12} />
            <span className="rating-num">{product.rating}</span>
            <span className="review-count">({product.reviews} reviews)</span>
          </div>
        </div>

        <Link
          to={`/market/marketplace/product/${product.id}`}
          className="product-title-link"
        >
          <h3 className="product-title">{product.name}</h3>
        </Link>

        {/* <p className="product-vendor">
          Sold by <strong>{product.seller}</strong>
        </p> */}

        <div className="product-logistics">
          <div className="logistic-item">
            <MapPin size={12} />
            <span>{product.location}</span>
          </div>
          <div className="logistic-item">
            <Truck size={12} />
            <span>{product.deliveryTime}</span>
          </div>
        </div>

        <div className="product-footer">
          <div className="price-stack">
            <div className="current-price">
              <span className="currency">PKR</span>
              <span className="val">{product.price.toLocaleString()}</span>
            </div>
            {product.originalPrice && (
              <span className="old-price">
                PKR {product.originalPrice.toLocaleString()}
              </span>
            )}
          </div>

          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onAddToCart?.(product);
            }}
            className={`elite-cart-add-btn ${isInCart ? "in-cart" : ""}`}
            aria-label="Add to Cart"
          >
            <ShoppingCart size={20} />
          </button>
        </div>
      </div>
    </article>
  );
};

export { ProductCard };
