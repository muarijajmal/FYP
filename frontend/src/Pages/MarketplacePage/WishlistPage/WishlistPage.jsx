import React from "react";
import { ProductCard } from "../../../Components/MarketplaceComponents/ProductCard/ProductCard";
import { useState } from "react";
import { Link } from "react-router";
import { Heart, ShoppingCart, Trash2, ArrowLeft } from "lucide-react";
import "./WishlistPage.css";

const WishlistPage = () => {
  const [wishlist, setWishlist] = useState([1, 2, 3, 4]);
  const [cart, setCart] = useState([]);

  const products = [
    {
      id: 1,
      name: "Handmade Ceramic Vase",
      seller: "Sarah's Pottery Studio",
      price: 4500,
      originalPrice: 6000,
      rating: 4.9,
      reviews: 127,
      image:
        "https://images.unsplash.com/photo-1656626277991-0fd06ae52d5c?w=600",
      location: "Lahore",
      deliveryTime: "2-3 days",
      discount: 25,
    },
    {
      id: 2,
      name: "Organic Pure Honey Jar",
      seller: "Golden Bee Farm",
      price: 2800,
      rating: 5.0,
      reviews: 89,
      image:
        "https://images.unsplash.com/photo-1645549826194-1956802d83c2?w=600",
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
        "https://images.unsplash.com/photo-1713813091326-6e455416f31c?w=600",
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
        "https://images.unsplash.com/photo-1630942047135-0c65700df966?w=600",
      location: "Lahore",
      deliveryTime: "2-3 days",
    },
  ];

  const wishlistProducts = products.filter((p) => wishlist.includes(p.id));

  const toggleWishlist = (productId) => {
    setWishlist((prev) => prev.filter((id) => id !== productId));
  };

  const toggleCart = (productId) => {
    setCart((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId],
    );
  };

  const addAllToCart = () => {
    setCart([...new Set([...cart, ...wishlist])]);
  };

  const clearWishlist = () => {
    if (window.confirm("Are you sure you want to clear your wishlist?")) {
      setWishlist([]);
    }
  };
  return (
    <>
      <div className="wishlist-page">
        {/* Header */}
        <section className="wishlist-header">
          <div className="wishlist-header-container">
            <div className="wishlist-header-content">
              <Link to="/market/markethomepage" className="back-link">
                <ArrowLeft className="back-icon" />
                Back to Marketplace
              </Link>
              <Link to="/market/marketplace/cart" className="cart-link">
                <ShoppingCart className="cart-link-icon" />
                Cart ({cart.length})
              </Link>
            </div>
          </div>
        </section>

        {/* Wishlist Content */}
        <section className="wishlist-content">
          <div className="wishlist-content-container">
            <div className="wishlist-title-section">
              <div className="wishlist-title-wrapper">
                <Heart className="wishlist-heart-icon" />
                <div>
                  <h1 className="wishlist-title">My Wishlist</h1>
                  <p className="wishlist-subtitle">
                    {wishlistProducts.length} items saved
                  </p>
                </div>
              </div>

              {wishlistProducts.length > 0 && (
                <div className="wishlist-actions">
                  <button onClick={addAllToCart} className="add-all-btn">
                    <ShoppingCart className="add-all-icon" />
                    Add All to Cart
                  </button>
                  <button onClick={clearWishlist} className="clear-all-btn">
                    <Trash2 className="clear-all-icon" />
                    Clear All
                  </button>
                </div>
              )}
            </div>

            {wishlistProducts.length > 0 ? (
              <div className="wishlist-grid">
                {wishlistProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onAddToCart={toggleCart}
                    onToggleWishlist={toggleWishlist}
                    isInCart={cart.includes(product.id)}
                    isInWishlist={true}
                  />
                ))}
              </div>
            ) : (
              <div className="empty-wishlist">
                <div className="empty-wishlist-icon-wrapper">
                  <Heart className="empty-wishlist-icon" />
                </div>
                <h3 className="empty-wishlist-title">Your wishlist is empty</h3>
                <p className="empty-wishlist-message">
                  Start adding products you love to your wishlist
                </p>
                <Link to="/market/markethomepage" className="browse-btn">
                  Browse Products
                </Link>
              </div>
            )}
          </div>
        </section>
      </div>
    </>
  );
};

export { WishlistPage };
