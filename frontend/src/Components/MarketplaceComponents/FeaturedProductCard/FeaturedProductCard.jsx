import React, { useState } from "react";
import { Heart, ShoppingCart, Star, TrendingUp } from "lucide-react";
import { Link } from "react-router-dom";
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
    <article className="elite-featured-card shadow-lg animate-up">
      <Link
        to={`/market/marketplace/product/${product.id}`}
        className="featured-image-link"
      >
        <div className="featured-image-container">
          {!imageLoaded && <div className="featured-loader" />}
          <img
            src={product.image}
            alt={product.name}
            className={`featured-main-img ${imageLoaded ? "visible" : "hidden"}`}
            onLoad={() => setImageLoaded(true)}
            loading="lazy"
          />

          <div className="exclusive-badge">
            <TrendingUp size={14} />
            <span>EXCLUSIVELY FEATURED</span>
          </div>

          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onToggleWishlist?.(product.id);
            }}
            className={`featured-wish-btn ${isInWishlist ? "active" : ""}`}
          >
            <Heart size={20} fill={isInWishlist ? "currentColor" : "none"} />
          </button>
        </div>
      </Link>

      <div className="featured-content">
        <div className="featured-header">
          <span className="elite-tag">Elite Choice</span>
          <div className="featured-stars">
            <Star size={14} fill="#fbbf24" color="#fbbf24" />
            <span className="rate-val">{product.rating}</span>
          </div>
        </div>

        <Link
          to={`/market/marketplace/product/${product.id}`}
          className="featured-name-link"
        >
          <h2 className="featured-name">{product.name}</h2>
        </Link>
        <p className="featured-seller">
          Curated from <strong>{product.seller}</strong>
        </p>

        <div className="featured-footer">
          <div className="featured-pricing">
            <div className="featured-price">
              <span className="featured-currency">PKR</span>
              <span className="featured-val">
                {product.price.toLocaleString()}
              </span>
            </div>
            {product.originalPrice && (
              <span className="featured-old-price">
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
            className={`featured-cart-btn ${isInCart ? "in-cart" : ""}`}
          >
            {isInCart ? "✓ IN CART" : "ADD TO CART"}
            <ShoppingCart size={18} />
          </button>
        </div>
      </div>
    </article>
  );
};

export { FeaturedProductCard };
