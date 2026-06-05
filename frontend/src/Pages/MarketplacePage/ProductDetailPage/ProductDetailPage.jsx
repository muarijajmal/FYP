import React, { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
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
  CheckCircle2,
} from "lucide-react";
import "./ProductDetailPage.css";
import { ProductCard } from "../../../Components/MarketplaceComponents/ProductCard/ProductCard";
import { products } from "../CategoryProductsPage/marketData";
import { useCart } from "../../contexts/CartContext";

// Zod Schema for Quantity
const quantitySchema = z.object({
  quantity: z.number().min(1).max(99),
});

const ProductDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { cart, addToCart } = useCart();
  const [activeTab, setActiveTab] = useState("description");
  const [wishlist, setWishlist] = useState([]);

  // Find product from marketData
  const product = products.find((p) => p.id === parseInt(id || "0")) || {
    id: 0,
    name: "Product Not Found",
    price: 0,
    image: "https://via.placeholder.com/400",
    seller: "Unknown",
    description: "The product you are looking for does not exist.",
    category: "Unknown",
    stock: 0,
    features: [],
  };

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(quantitySchema),
    defaultValues: {
      quantity: 1,
    },
  });

  const quantity = watch("quantity");

  const handleQuantityChange = (change) => {
    const newQuantity = quantity + change;
    if (newQuantity >= 1 && newQuantity <= (product.stock || 99)) {
      setValue("quantity", newQuantity);
    }
  };

  const onSubmit = (data) => {
    addToCart(product, data.quantity);
  };

  const isInCart = cart.some((item) => item.id === product.id);
  const isInWishlist = wishlist.includes(product.id);

  const toggleWishlist = () => {
    setWishlist((prev) =>
      prev.includes(product.id)
        ? prev.filter((id) => id !== product.id)
        : [...prev, product.id],
    );
  };

  // Mock data for display if original missing from marketData
  const displayImages = product.images || [
    product.image,
    product.image,
    product.image,
  ];
  const displayRating = product.rating || 4.5;
  const displayReviews = product.reviews || 0;
  const displayFeatures = product.features || [
    "High quality materials",
    "Eco-friendly production",
    "Exclusive artisan design",
    "Handmade with care",
  ];

  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  if (product.id === 0) {
    return (
      <div className="product-not-found">
        <h2>Product Not Found</h2>
        <Link to="/market/marketplace">Back to Marketplace</Link>
      </div>
    );
  }

  return (
    <div className="product-detail-page">
      <section className="product-detail-header">
        <div className="product-detail-container">
          <div className="header-nav">
            <Link to="/market/markethomepage" className="back-link">
              <ArrowLeft size={18} />
              <span>Back to Marketplace</span>
            </Link>
            <button className="share-btn">
              <Share2 size={18} />
              <span>Share</span>
            </button>
          </div>
        </div>
      </section>

      <section className="product-main">
        <div className="product-detail-container">
          <div className="product-grid">
            {/* Gallery */}
            <div className="product-gallery">
              <div className="main-image">
                <img src={displayImages[0]} alt={product.name} />
              </div>
              <div className="thumbnail-strip">
                {displayImages.map((img, i) => (
                  <div key={i} className="thumb">
                    <img src={img} alt={`${product.name} thumbnail ${i}`} />
                  </div>
                ))}
              </div>
            </div>

            {/* Info */}
            <div className="product-info">
              <div className="info-header">
                <span className="category-tag">{product.category}</span>
                <h1 className="title">{product.name}</h1>
                <div className="rating-row">
                  <div className="stars">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={16}
                        fill={
                          i < Math.floor(displayRating) ? "#fbbf24" : "none"
                        }
                        stroke={
                          i < Math.floor(displayRating) ? "#fbbf24" : "#cbd5e1"
                        }
                      />
                    ))}
                  </div>
                  <span className="reviews">({displayReviews} reviews)</span>
                </div>
              </div>

              <div className="price-block">
                <div className="price-row">
                  <span className="current-price">
                    PKR {product.price.toLocaleString()}
                  </span>
                  {product.originalPrice && (
                    <span className="original-price">
                      PKR {product.originalPrice.toLocaleString()}
                    </span>
                  )}
                </div>
                <p className="tax-inclusive">Inclusive of all taxes</p>
              </div>

              <div className="stock-info">
                <div
                  className={`status-dot ${product.stock > 0 ? "in-stock" : "out-of-stock"}`}
                ></div>
                <span>
                  {product.stock > 0
                    ? `In Stock - ${product.stock} units available`
                    : "Out of Stock"}
                </span>
              </div>

              <div className="shipping-highlights">
                <div className="highlight">
                  <Truck size={18} />
                  <span>Delivery in 2-3 days</span>
                </div>
                <div className="highlight">
                  <Shield size={18} />
                  <span>Secure Transaction</span>
                </div>
                <div className="highlight">
                  <RefreshCw size={18} />
                  <span>7 Days Returns</span>
                </div>
              </div>

              <form onSubmit={handleSubmit(onSubmit)} className="purchase-form">
                <div className="quantity-section">
                  <label>Quantity</label>
                  <div className="qty-controls">
                    <div className="selector">
                      <button
                        type="button"
                        onClick={() => handleQuantityChange(-1)}
                        disabled={quantity <= 1}
                      >
                        <Minus size={16} />
                      </button>
                      <input
                        type="number"
                        {...register("quantity", { valueAsNumber: true })}
                        readOnly
                      />
                      <button
                        type="button"
                        onClick={() => handleQuantityChange(1)}
                        disabled={quantity >= product.stock}
                      >
                        <Plus size={16} />
                      </button>
                    </div>
                    <span className="subtotal">
                      PKR {(product.price * quantity).toLocaleString()}
                    </span>
                  </div>
                </div>

                <div className="action-btns">
                  <button
                    type="submit"
                    className={`add-to-cart-btn ${isInCart ? "added" : ""}`}
                  >
                    <ShoppingCart size={20} />
                    {isInCart ? "Added to Cart" : "Add to Cart"}
                  </button>
                  <button
                    type="button"
                    onClick={toggleWishlist}
                    className={`wishlist-btn ${isInWishlist ? "active" : ""}`}
                  >
                    <Heart
                      size={20}
                      fill={isInWishlist ? "#ef4444" : "none"}
                      stroke={isInWishlist ? "#ef4444" : "currentColor"}
                    />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => navigate(`/market/marketplace/cart`)}
                  className="buy-now-btn"
                >
                  Buy Now
                </button>
              </form>

              <div className="social-share">
                <p>Share this product:</p>
                <div className="share-icons">
                  <button className="fb">
                    <Facebook size={18} />
                  </button>
                  <button className="tw">
                    <Twitter size={18} />
                  </button>
                  <button className="wa">
                    <MessageCircle size={18} />
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="product-tabs-container">
            <div className="tabs-nav">
              <button
                onClick={() => setActiveTab("description")}
                className={activeTab === "description" ? "active" : ""}
              >
                Description
              </button>
              <button
                onClick={() => setActiveTab("reviews")}
                className={activeTab === "reviews" ? "active" : ""}
              >
                Reviews
              </button>
              <button
                onClick={() => setActiveTab("shipping")}
                className={activeTab === "shipping" ? "active" : ""}
              >
                Shipping
              </button>
            </div>

            <div className="tabs-content">
              {activeTab === "description" && (
                <div className="desc-tab">
                  <h3>About this item</h3>
                  <p>{product.description}</p>
                  <h4>Key Features</h4>
                  <ul>
                    {displayFeatures.map((f, i) => (
                      <li key={i}>
                        <CheckCircle2 size={14} />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {activeTab === "reviews" && (
                <div className="reviews-tab">
                  <p>Product reviews will appear here.</p>
                </div>
              )}
              {activeTab === "shipping" && (
                <div className="shipping-tab">
                  <div className="shipping-grid">
                    <div className="ship-card">
                      <Truck size={24} />
                      <h5>Delivery Options</h5>
                      <p>Cash on Delivery Available</p>
                      <p>Standard Shipping (2-5 business days)</p>
                    </div>
                    <div className="ship-card">
                      <RefreshCw size={24} />
                      <h5>Easy Returns</h5>
                      <p>7-day hassle-free return policy</p>
                    </div>
                    <div className="ship-card">
                      <Shield size={24} />
                      <h5>Packaging</h5>
                      <p>Premium discrete packaging</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="related-section">
            <h3>You May Also Like</h3>
            <div className="related-grid">
              {relatedProducts.map((rel) => (
                <ProductCard
                  key={rel.id}
                  product={rel}
                  onAddToCart={() => addToCart(rel)}
                  isInCart={cart.some((item) => item.id === rel.id)}
                />
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export { ProductDetailPage };
