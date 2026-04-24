import React from "react";
import { useState } from "react";
import { useParams, Link } from "react-router";
import {
  Star,
  Minus,
  Plus,
  ShoppingCart,
  Heart,
  ArrowLeft,
  Shield,
  Truck,
  RefreshCw,
  Share2,
  Facebook,
  Twitter,
  MessageCircle,
} from "lucide-react";
import { ProductCard } from "../../../Components/MarketplaceComponents/ProductCard/ProductCard";
import { ProductImageGallery } from "../../../Components/MarketplaceComponents/ProductImageGallery/ProductImageGallery";
import { SellerMiniProfile } from "../../../Components/MarketplaceComponents/SellerMiniProfile/SellerMiniProfile";
import { ReviewsSection } from "../../../Components/MarketplaceComponents/ReviewsSection/ReviewsSection";
import "./ProductDetailPage.css";

const ProductDetailPage = () => {
  const { id } = useParams();
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState("description");
  const [isInWishlist, setIsInWishlist] = useState(false);
  const [isInCart, setIsInCart] = useState(false);

  const product = {
    id: parseInt(id || "1"),
    name: "Handmade Ceramic Vase with Traditional Design",
    price: 4500,
    originalPrice: 6000,
    seller: "Sarah's Pottery Studio",
    rating: 4.8,
    reviews: 124,
    images: [
      "https://images.unsplash.com/photo-1656626277991-0fd06ae52d5c?w=800",
      "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?w=800",
      "https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=800",
      "https://images.unsplash.com/photo-1593115057322-e94b77572f20?w=800",
    ],
    description:
      "Beautiful handcrafted ceramic vase perfect for your home decor. Each piece is uniquely made with love and attention to detail by our skilled artisans. The traditional design features intricate patterns inspired by Pakistani heritage, making it a perfect centerpiece for any room.\n\nMade from high-quality clay and finished with a durable glaze that ensures longevity. This vase is not just a decorative piece but a work of art that tells a story of craftsmanship and tradition.",
    category: "Home Decor",
    inStock: true,
    stock: 12,
    location: "Lahore, Pakistan",
    deliveryTime: "2-3 days",
    features: [
      "100% handmade with premium quality clay",
      "Unique traditional design - no two pieces are exactly alike",
      "Durable food-safe glaze finish",
      "Perfect for fresh or dried flowers",
      "Easy to clean and maintain",
      "Dimensions: 12 inches height, 6 inches diameter",
      "Weight: Approximately 1.5 kg",
    ],
  };

  const sellerInfo = {
    id: 1,
    name: "Sarah's Pottery Studio",
    avatar:
      "https://images.unsplash.com/photo-1740637275380-3d0f70d84600?w=200",
    rating: 4.9,
    totalReviews: 256,
    location: "Lahore, Pakistan",
    joinDate: "Jan 2024",
    totalProducts: 45,
    responseRate: 98,
    responseTime: "Within 2 hours",
  };

  const reviews = [
    {
      id: 1,
      userName: "Ahmad Khan",
      userAvatar:
        "https://images.unsplash.com/photo-1758519290189-b8a631e2fc0b?w=100",
      rating: 5,
      date: "Mar 1, 2026",
      comment:
        "Absolutely love this vase! The craftsmanship is excellent and it looks stunning in my living room. The seller was very responsive and the packaging was secure.",
      images: [
        "https://images.unsplash.com/photo-1656626277991-0fd06ae52d5c?w=200",
      ],
      helpful: 12,
      verified: true,
    },
    {
      id: 2,
      userName: "Fatima Ali",
      userAvatar:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100",
      rating: 5,
      date: "Feb 28, 2026",
      comment:
        "Great quality and fast delivery. Highly recommend! The traditional design is beautiful and authentic.",
      helpful: 8,
      verified: true,
    },
    {
      id: 3,
      userName: "Hassan Ahmed",
      userAvatar:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100",
      rating: 4,
      date: "Feb 25, 2026",
      comment:
        "Beautiful vase, slightly smaller than I expected but still very nice. The colors are vibrant and it's well-made.",
      helpful: 5,
      verified: true,
    },
  ];

  const relatedProducts = [
    {
      id: 2,
      name: "Organic Pure Honey Jar",
      seller: "Golden Bee Farm",
      price: 2800,
      rating: 5.0,
      reviews: 89,
      image:
        "https://images.unsplash.com/photo-1645549826194-1956802d83c2?w=400",
      location: "Islamabad",
      deliveryTime: "1-2 days",
    },
    {
      id: 3,
      name: "Watercolor Art Print",
      seller: "Emma's Gallery",
      price: 3500,
      rating: 4.8,
      reviews: 64,
      image:
        "https://images.unsplash.com/photo-1713813091326-6e455416f31c?w=400",
      location: "Karachi",
      deliveryTime: "3-4 days",
    },
    {
      id: 4,
      name: "Natural Soap Collection",
      seller: "Pure Soap Co",
      price: 2200,
      rating: 4.9,
      reviews: 156,
      image:
        "https://images.unsplash.com/photo-1630942047135-0c65700df966?w=400",
      location: "Lahore",
      deliveryTime: "2-3 days",
    },
    {
      id: 5,
      name: "Leather Journal",
      seller: "Crafted Books",
      price: 3800,
      rating: 4.7,
      reviews: 92,
      image:
        "https://images.unsplash.com/photo-1677064061401-f77f966ff8a1?w=400",
      location: "Rawalpindi",
      deliveryTime: "2-3 days",
    },
  ];

  const handleQuantityChange = (change) => {
    const newQuantity = quantity + change;
    if (newQuantity >= 1 && newQuantity <= product.stock) {
      setQuantity(newQuantity);
    }
  };

  const discount = product.originalPrice
    ? Math.round(
        ((product.originalPrice - product.price) / product.originalPrice) * 100,
      )
    : 0;

  return (
    <>
      <div className="product-detail-page">
        {/* Breadcrumb */}
        <section className="product-detail-header">
          <div className="product-detail-header-container">
            <div className="product-detail-header-content">
              <Link to="/markethomepage" className="back-link">
                <ArrowLeft className="back-icon" />
                Back to Marketplace
              </Link>
              <button className="share-button">
                <Share2 className="share-icon" />
                <span className="share-text">Share</span>
              </button>
            </div>
          </div>
        </section>

        {/* Product Detail */}
        <section className="product-detail-content">
          <div className="product-detail-container">
            <div className="product-detail-grid">
              {/* Product Images */}
              <div className="product-images-section">
                <ProductImageGallery
                  images={product.images}
                  productName={product.name}
                />
              </div>

              {/* Product Info */}
              <div className="product-info-section">
                <span className="product-category-badge">
                  {product.category}
                </span>

                <h1 className="product-title">{product.name}</h1>

                {/* Rating */}
                <div className="product-rating-wrapper">
                  <div className="product-rating">
                    <div className="stars-wrapper">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`star ${i < Math.floor(product.rating) ? "star-filled" : "star-empty"}`}
                        />
                      ))}
                    </div>
                    <span className="rating-value">{product.rating}</span>
                  </div>
                  <button
                    onClick={() => setActiveTab("reviews")}
                    className="reviews-link"
                  >
                    ({product.reviews} reviews)
                  </button>
                </div>

                {/* Price */}
                <div className="product-price-wrapper">
                  <div className="product-price">
                    <span className="current-price">
                      PKR {product.price.toLocaleString()}
                    </span>
                    {product.originalPrice && (
                      <>
                        <span className="original-price">
                          PKR {product.originalPrice.toLocaleString()}
                        </span>
                        <span className="discount-badge">{discount}% OFF</span>
                      </>
                    )}
                  </div>
                  <p className="price-note">Inclusive of all taxes</p>
                </div>

                {/* Stock Status */}
                <div className="stock-status">
                  {product.inStock ? (
                    <div className="stock-in">
                      <div className="stock-dot"></div>
                      <p className="stock-text">
                        In Stock - {product.stock} units available
                      </p>
                    </div>
                  ) : (
                    <p className="stock-out">Out of Stock</p>
                  )}
                </div>

                {/* Delivery Info */}
                <div className="delivery-info">
                  <div className="delivery-item">
                    <Truck className="delivery-icon" />
                    <span className="delivery-text">
                      Delivery in {product.deliveryTime}
                    </span>
                  </div>
                  <div className="delivery-item">
                    <Shield className="delivery-icon" />
                    <span className="delivery-text">
                      Cash on Delivery Available
                    </span>
                  </div>
                  <div className="delivery-item">
                    <RefreshCw className="delivery-icon" />
                    <span className="delivery-text">7 Days Return Policy</span>
                  </div>
                </div>

                {/* Quantity Selector */}
                <div className="quantity-section">
                  <label className="quantity-label">Quantity</label>
                  <div className="quantity-controls">
                    <div className="quantity-selector">
                      <button
                        onClick={() => handleQuantityChange(-1)}
                        disabled={quantity <= 1}
                        className="quantity-btn"
                      >
                        <Minus className="quantity-icon" />
                      </button>
                      <span className="quantity-value">{quantity}</span>
                      <button
                        onClick={() => handleQuantityChange(1)}
                        disabled={quantity >= product.stock}
                        className="quantity-btn"
                      >
                        <Plus className="quantity-icon" />
                      </button>
                    </div>
                    <span className="total-price">
                      Total: PKR {(product.price * quantity).toLocaleString()}
                    </span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="action-buttons">
                  <button
                    onClick={() => setIsInCart(!isInCart)}
                    className={`cart-btn ${isInCart ? "cart-btn-added" : ""}`}
                  >
                    <ShoppingCart className="cart-icon" />
                    {isInCart ? "Added to Cart" : "Add to Cart"}
                  </button>
                  <button
                    onClick={() => setIsInWishlist(!isInWishlist)}
                    className={`wishlist-btn ${isInWishlist ? "wishlist-btn-active" : ""}`}
                  >
                    <Heart
                      className={`wishlist-icon ${isInWishlist ? "wishlist-icon-filled" : ""}`}
                    />
                  </button>
                </div>

                <Link to="/marketplace/checkout" className="buy-now-btn">
                  Buy Now
                </Link>

                {/* Share Buttons */}
                <div className="share-buttons">
                  <p className="share-label">Share this product:</p>
                  <div className="share-icons">
                    <button className="share-facebook">
                      <Facebook className="share-social-icon" />
                    </button>
                    <button className="share-twitter">
                      <Twitter className="share-social-icon" />
                    </button>
                    <button className="share-whatsapp">
                      <MessageCircle className="share-social-icon" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Tabs */}
            <div className="product-tabs">
              <div className="tabs-header">
                <div className="tabs-buttons">
                  {["description", "reviews", "shipping"].map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`tab-btn ${activeTab === tab ? "tab-btn-active" : ""}`}
                    >
                      {tab === "description" && "Description"}
                      {tab === "reviews" && `Reviews (${product.reviews})`}
                      {tab === "shipping" && "Shipping Info"}
                      {activeTab === tab && (
                        <div className="tab-indicator"></div>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Tab Content */}
              <div className="tab-content">
                {activeTab === "description" && (
                  <div className="description-tab">
                    <h3 className="description-title">Product Description</h3>
                    <p className="description-text">{product.description}</p>

                    <h4 className="features-title">Key Features</h4>
                    <ul className="features-list">
                      {product.features.map((feature, index) => (
                        <li key={index} className="feature-item">
                          <div className="feature-check">
                            <span className="feature-check-icon">✓</span>
                          </div>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {activeTab === "reviews" && (
                  <ReviewsSection
                    reviews={reviews}
                    averageRating={product.rating}
                    totalReviews={product.reviews}
                    ratingDistribution={{ 5: 89, 4: 25, 3: 7, 2: 2, 1: 1 }}
                  />
                )}

                {activeTab === "shipping" && (
                  <div className="shipping-tab">
                    <h3 className="shipping-title">Shipping Information</h3>

                    <div className="shipping-cards">
                      <div className="shipping-card delivery-card">
                        <h4 className="shipping-card-title">
                          <Truck className="shipping-card-icon" />
                          Delivery Options
                        </h4>
                        <p className="shipping-card-text">
                          Cash on Delivery (COD) - Pay when you receive
                        </p>
                        <p className="shipping-card-text">
                          Standard Delivery: {product.deliveryTime}
                        </p>
                      </div>

                      <div className="shipping-card return-card">
                        <h4 className="shipping-card-title">
                          <RefreshCw className="shipping-card-icon" />
                          Return Policy
                        </h4>
                        <p className="shipping-card-text">
                          7 days return and exchange policy
                        </p>
                        <p className="shipping-card-text">
                          Product must be unused and in original packaging
                        </p>
                      </div>

                      <div className="shipping-card packaging-card">
                        <h4 className="shipping-card-title">
                          <Shield className="shipping-card-icon" />
                          Secure Packaging
                        </h4>
                        <p className="shipping-card-text">
                          All products are carefully packaged to ensure safe
                          delivery
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Seller Profile */}
            <div className="seller-section">
              <h3 className="seller-section-title">About the Seller</h3>
              <SellerMiniProfile seller={sellerInfo} />
            </div>

            {/* Related Products */}
            <div className="related-products">
              <h3 className="related-products-title">You May Also Like</h3>
              <div className="related-products-grid">
                {relatedProducts.map((relProduct) => (
                  <ProductCard key={relProduct.id} product={relProduct} />
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export { ProductDetailPage };
