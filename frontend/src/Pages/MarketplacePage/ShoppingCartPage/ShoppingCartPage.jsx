import React from "react";
import { useState } from "react";
import { Link } from "react-router";
import {
  ShoppingCart,
  Trash2,
  Plus,
  Minus,
  ArrowLeft,
  ArrowRight,
  Heart,
  ShoppingBag,
} from "lucide-react";
import "./ShoppingCartPage.css";

const ShoppingCartPage = () => {
  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      productId: 1,
      name: "Handmade Ceramic Vase",
      seller: "Sarah's Pottery Studio",
      price: 4500,
      image:
        "https://images.unsplash.com/photo-1656626277991-0fd06ae52d5c?w=400",
      quantity: 1,
      stock: 12,
    },
    {
      id: 2,
      productId: 2,
      name: "Organic Pure Honey Jar Set",
      seller: "Golden Bee Farm",
      price: 2800,
      image:
        "https://images.unsplash.com/photo-1645549826194-1956802d83c2?w=400",
      quantity: 2,
      stock: 20,
    },
    {
      id: 3,
      productId: 3,
      name: "Natural Soap Collection",
      seller: "Pure Soap Co",
      price: 2200,
      image:
        "https://images.unsplash.com/photo-1630942047135-0c65700df966?w=400",
      quantity: 1,
      stock: 15,
    },
  ]);

  const updateQuantity = (itemId, change) => {
    setCartItems((prev) =>
      prev.map((item) => {
        if (item.id === itemId) {
          const newQuantity = Math.max(
            1,
            Math.min(item.stock, item.quantity + change),
          );
          return { ...item, quantity: newQuantity };
        }
        return item;
      }),
    );
  };

  const removeItem = (itemId) => {
    setCartItems((prev) => prev.filter((item) => item.id !== itemId));
  };

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );
  const deliveryCharges = subtotal > 5000 ? 0 : 200;
  const total = subtotal + deliveryCharges;
  return (
    <>
      <div className="cart-page">
        {/* Header */}
        <section className="cart-header">
          <div className="cart-header-container">
            <Link to="/markethomepage" className="back-link">
              <ArrowLeft className="back-icon" />
              Continue Shopping
            </Link>
          </div>
        </section>

        <section className="cart-content">
          <div className="cart-content-container">
            <div className="cart-title-wrapper">
              <ShoppingCart className="cart-icon" />
              <div>
                <h1 className="cart-title">Shopping Cart</h1>
                <p className="cart-subtitle">
                  {cartItems.length} items in your cart
                </p>
              </div>
            </div>

            {cartItems.length > 0 ? (
              <div className="cart-grid">
                {/* Cart Items */}
                <div className="cart-items">
                  {cartItems.map((item) => (
                    <div key={item.id} className="cart-item">
                      <div className="cart-item-content">
                        <Link
                          to={`/marketplace/product/${item.productId}`}
                          className="cart-item-image-link"
                        >
                          <img
                            src={item.image}
                            alt={item.name}
                            className="cart-item-image"
                          />
                        </Link>

                        <div className="cart-item-details">
                          <Link
                            to={`/marketplace/product/${item.productId}`}
                            className="cart-item-name"
                          >
                            {item.name}
                          </Link>
                          <p className="cart-item-seller">by {item.seller}</p>

                          <div className="cart-item-price-section">
                            <div className="cart-item-price-wrapper">
                              <span className="cart-item-price">
                                PKR {item.price.toLocaleString()}
                              </span>
                            </div>

                            {/* Quantity Controls */}
                            <div className="cart-item-controls">
                              <div className="quantity-controls">
                                <button
                                  onClick={() => updateQuantity(item.id, -1)}
                                  disabled={item.quantity <= 1}
                                  className="quantity-btn"
                                >
                                  <Minus className="quantity-icon" />
                                </button>
                                <span className="quantity-value">
                                  {item.quantity}
                                </span>
                                <button
                                  onClick={() => updateQuantity(item.id, 1)}
                                  disabled={item.quantity >= item.stock}
                                  className="quantity-btn"
                                >
                                  <Plus className="quantity-icon" />
                                </button>
                              </div>

                              <button
                                onClick={() => removeItem(item.id)}
                                className="remove-btn"
                              >
                                <Trash2 className="remove-icon" />
                              </button>
                            </div>
                          </div>

                          {/* Item Total */}
                          <div className="cart-item-total">
                            <span className="item-total-label">
                              Item Total:
                            </span>
                            <span className="item-total-value">
                              PKR{" "}
                              {(item.price * item.quantity).toLocaleString()}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Order Summary */}
                <div className="order-summary">
                  <div className="order-summary-card">
                    <h2 className="order-summary-title">Order Summary</h2>

                    <div className="order-summary-details">
                      <div className="summary-row">
                        <span className="summary-label">
                          Subtotal ({cartItems.length} items)
                        </span>
                        <span className="summary-value">
                          PKR {subtotal.toLocaleString()}
                        </span>
                      </div>

                      <div className="summary-row">
                        <span className="summary-label">Delivery Charges</span>
                        <span className="summary-value">
                          {deliveryCharges === 0 ? (
                            <span className="free-delivery">FREE</span>
                          ) : (
                            `PKR ${deliveryCharges}`
                          )}
                        </span>
                      </div>

                      {subtotal < 5000 && (
                        <div className="delivery-message">
                          Add PKR {(5000 - subtotal).toLocaleString()} more for
                          free delivery
                        </div>
                      )}

                      <div className="total-section">
                        <div className="total-row">
                          <span className="total-label">Total</span>
                          <span className="total-value">
                            PKR {total.toLocaleString()}
                          </span>
                        </div>
                      </div>
                    </div>

                    <Link to="/marketplace/checkout" className="checkout-btn">
                      Proceed to Checkout
                      <ArrowRight className="checkout-icon" />
                    </Link>

                    <Link
                      to="/markethomepage"
                      className="continue-shopping-btn"
                    >
                      <ShoppingBag className="continue-icon" />
                      Continue Shopping
                    </Link>

                    <div className="info-section">
                      <div className="info-item">
                        <span className="info-check">✓</span>
                        <span>Cash on Delivery Available</span>
                      </div>
                      <div className="info-item">
                        <span className="info-check">✓</span>
                        <span>7 Days Return Policy</span>
                      </div>
                      <div className="info-item">
                        <span className="info-check">✓</span>
                        <span>Secure Payment</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="empty-cart">
                <div className="empty-cart-icon-wrapper">
                  <ShoppingCart className="empty-cart-icon" />
                </div>
                <h3 className="empty-cart-title">Your cart is empty</h3>
                <p className="empty-cart-message">
                  Add some products to get started
                </p>
                <Link to="/markethomepage" className="browse-products-btn">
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

export { ShoppingCartPage };
