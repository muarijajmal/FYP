import React from "react";
import { useState } from "react";
import { Link, useNavigate } from "react-router";
import {
  ArrowLeft,
  MapPin,
  Phone,
  User,
  CreditCard,
  Package,
} from "lucide-react";
import "./CheckoutPage.css";

const CheckoutPage = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    address: "",
    city: "",
    postalCode: "",
    notes: "",
  });

  const cartItems = [
    {
      id: 1,
      name: "Handmade Ceramic Vase",
      price: 4500,
      quantity: 1,
      image:
        "https://images.unsplash.com/photo-1656626277991-0fd06ae52d5c?w=100",
    },
    {
      id: 2,
      name: "Organic Honey Jar Set",
      price: 2800,
      quantity: 2,
      image:
        "https://images.unsplash.com/photo-1645549826194-1956802d83c2?w=100",
    },
  ];

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );
  const deliveryCharges = 200;
  const total = subtotal + deliveryCharges;

  const handleInputChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    navigate("/marketplace/order-tracking/12345");
  };

  return (
    <>
      <div className="checkout-page">
        {/* Header */}
        <section className="checkout-header">
          <div className="checkout-header-container">
            <Link to="/marketplace/cart" className="back-link">
              <ArrowLeft className="back-icon" />
              Back to Cart
            </Link>
          </div>
        </section>

        <section className="checkout-content">
          <div className="checkout-content-container">
            <h1 className="checkout-title">Checkout</h1>

            {/* Progress Steps */}
            <div className="progress-steps">
              <div className="steps-wrapper">
                {[
                  { num: 1, label: "Shipping" },
                  { num: 2, label: "Review" },
                  { num: 3, label: "Payment" },
                ].map((s, idx) => (
                  <div key={s.num} className="step-item">
                    <div className="step-content">
                      <div
                        className={`step-circle ${step >= s.num ? "step-circle-active" : "step-circle-inactive"}`}
                      >
                        {s.num}
                      </div>
                      <span
                        className={`step-label ${step >= s.num ? "step-label-active" : "step-label-inactive"}`}
                      >
                        {s.label}
                      </span>
                    </div>
                    {idx < 2 && (
                      <div
                        className={`step-line ${step > s.num ? "step-line-active" : "step-line-inactive"}`}
                      />
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="checkout-grid">
              {/* Checkout Form */}
              <div className="checkout-form">
                <form onSubmit={handlePlaceOrder} className="form-container">
                  {/* Step 1: Shipping Information */}
                  {step === 1 && (
                    <div className="form-card">
                      <h2 className="form-card-title">
                        <MapPin className="form-card-icon" />
                        Shipping Information
                      </h2>

                      <div className="form-fields">
                        <div className="form-row">
                          <div className="form-group">
                            <label className="form-label">Full Name *</label>
                            <input
                              type="text"
                              name="fullName"
                              value={formData.fullName}
                              onChange={handleInputChange}
                              required
                              className="form-input"
                              placeholder="Enter your full name"
                            />
                          </div>
                          <div className="form-group">
                            <label className="form-label">Phone Number *</label>
                            <input
                              type="tel"
                              name="phone"
                              value={formData.phone}
                              onChange={handleInputChange}
                              required
                              className="form-input"
                              placeholder="03XX-XXXXXXX"
                            />
                          </div>
                        </div>

                        <div className="form-group">
                          <label className="form-label">Email (Optional)</label>
                          <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleInputChange}
                            className="form-input"
                            placeholder="your@email.com"
                          />
                        </div>

                        <div className="form-group">
                          <label className="form-label">
                            Delivery Address *
                          </label>
                          <textarea
                            name="address"
                            value={formData.address}
                            onChange={handleInputChange}
                            required
                            rows={3}
                            className="form-textarea"
                            placeholder="House/Flat No., Street Name, Area"
                          />
                        </div>

                        <div className="form-row">
                          <div className="form-group">
                            <label className="form-label">City *</label>
                            <select
                              name="city"
                              value={formData.city}
                              onChange={handleInputChange}
                              required
                              className="form-select"
                            >
                              <option value="">Select City</option>
                              <option value="lahore">Lahore</option>
                              <option value="karachi">Karachi</option>
                              <option value="islamabad">Islamabad</option>
                              <option value="rawalpindi">Rawalpindi</option>
                              <option value="faisalabad">Faisalabad</option>
                              <option value="multan">Multan</option>
                            </select>
                          </div>
                          <div className="form-group">
                            <label className="form-label">Postal Code</label>
                            <input
                              type="text"
                              name="postalCode"
                              value={formData.postalCode}
                              onChange={handleInputChange}
                              className="form-input"
                              placeholder="54000"
                            />
                          </div>
                        </div>

                        <div className="form-group">
                          <label className="form-label">
                            Order Notes (Optional)
                          </label>
                          <textarea
                            name="notes"
                            value={formData.notes}
                            onChange={handleInputChange}
                            rows={2}
                            className="form-textarea"
                            placeholder="Any special instructions for delivery"
                          />
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => setStep(2)}
                        className="continue-btn"
                      >
                        Continue to Review
                      </button>
                    </div>
                  )}

                  {/* Step 2: Order Review */}
                  {step === 2 && (
                    <div className="form-card">
                      <h2 className="form-card-title">
                        <Package className="form-card-icon" />
                        Review Your Order
                      </h2>

                      <div className="review-items">
                        {cartItems.map((item) => (
                          <div key={item.id} className="review-item">
                            <img
                              src={item.image}
                              alt={item.name}
                              className="review-item-image"
                            />
                            <div className="review-item-details">
                              <h3 className="review-item-name">{item.name}</h3>
                              <p className="review-item-quantity">
                                Quantity: {item.quantity}
                              </p>
                            </div>
                            <span className="review-item-price">
                              PKR{" "}
                              {(item.price * item.quantity).toLocaleString()}
                            </span>
                          </div>
                        ))}
                      </div>

                      <div className="delivery-address-review">
                        <h3 className="delivery-address-title">
                          Delivery Address
                        </h3>
                        <p className="delivery-address-text">
                          {formData.fullName}
                        </p>
                        <p className="delivery-address-text">
                          {formData.phone}
                        </p>
                        <p className="delivery-address-text">
                          {formData.address}
                        </p>
                        <p className="delivery-address-text">{formData.city}</p>
                      </div>

                      <div className="review-buttons">
                        <button
                          type="button"
                          onClick={() => setStep(1)}
                          className="back-btn"
                        >
                          Back
                        </button>
                        <button
                          type="button"
                          onClick={() => setStep(3)}
                          className="continue-btn"
                        >
                          Continue to Payment
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Step 3: Payment Method */}
                  {step === 3 && (
                    <div className="form-card">
                      <h2 className="form-card-title">
                        <CreditCard className="form-card-icon" />
                        Payment Method
                      </h2>

                      <div className="payment-method">
                        <div className="payment-method-card">
                          <div className="payment-method-header">
                            <div className="payment-method-icon">
                              <CreditCard className="payment-icon" />
                            </div>
                            <div>
                              <h3 className="payment-method-title">
                                Cash on Delivery (COD)
                              </h3>
                              <p className="payment-method-description">
                                Pay when you receive your order
                              </p>
                            </div>
                          </div>
                          <p className="payment-method-note">
                            Please keep exact change ready. Our delivery person
                            will hand over your order after payment.
                          </p>
                        </div>
                      </div>

                      <div className="payment-buttons">
                        <button
                          type="button"
                          onClick={() => setStep(2)}
                          className="back-btn"
                        >
                          Back
                        </button>
                        <button type="submit" className="place-order-btn">
                          Place Order
                        </button>
                      </div>
                    </div>
                  )}
                </form>
              </div>

              {/* Order Summary Sidebar */}
              <div className="order-summary-sidebar">
                <div className="order-summary-card">
                  <h2 className="order-summary-title">Order Summary</h2>

                  <div className="order-summary-details">
                    <div className="summary-row">
                      <span className="summary-label">Subtotal</span>
                      <span className="summary-value">
                        PKR {subtotal.toLocaleString()}
                      </span>
                    </div>
                    <div className="summary-row">
                      <span className="summary-label">Delivery</span>
                      <span className="summary-value">
                        PKR {deliveryCharges}
                      </span>
                    </div>
                    <div className="summary-total">
                      <span className="total-label">Total</span>
                      <span className="total-value">
                        PKR {total.toLocaleString()}
                      </span>
                    </div>
                  </div>

                  <div className="order-features">
                    <div className="feature-item">
                      <span className="feature-check">✓</span>
                      <span>Cash on Delivery</span>
                    </div>
                    <div className="feature-item">
                      <span className="feature-check">✓</span>
                      <span>7 Days Return</span>
                    </div>
                    <div className="feature-item">
                      <span className="feature-check">✓</span>
                      <span>Secure Packaging</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export { CheckoutPage };
