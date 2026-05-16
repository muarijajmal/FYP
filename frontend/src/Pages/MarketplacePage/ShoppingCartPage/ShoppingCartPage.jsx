import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
  ShoppingCart,
  Trash2,
  Plus,
  Minus,
  ArrowLeft,
  ArrowRight,
  ShoppingBag,
  Ticket,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useCart } from "../../contexts/CartContext";
import "./ShoppingCartPage.css";

// Zod Schema for Promo Code
const promoSchema = z.object({
  promoCode: z
    .string()
    .min(5, "Code must be at least 5 characters")
    .max(12, "Code too long"),
});

const ShoppingCartPage = () => {
  const { cart, removeFromCart, updateQuantity, cartTotal } = useCart();
  const [discount, setDiscount] = useState(0);
  const [appliedPromo, setAppliedPromo] = useState(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm({
    resolver: zodResolver(promoSchema),
  });

  const onPromoSubmit = async (data) => {
    // Simulate API check
    await new Promise((r) => setTimeout(r, 600));
    if (data.promoCode.toUpperCase() === "ELITE10") {
      setDiscount(0.1); // 10% discount
      setAppliedPromo(data.promoCode.toUpperCase());
      reset();
    } else {
      alert("Invalid Promo Code! Try 'ELITE10'");
    }
  };

  const subtotal = cartTotal;
  const discountAmount = subtotal * discount;
  const deliveryCharges = subtotal > 5000 ? 0 : 200;
  const total = subtotal - discountAmount + deliveryCharges;

  return (
    <div className="cart-page">
      <section className="cart-header">
        <div className="cart-container">
          <Link to="/market/markethomepage" className="back-link">
            <ArrowLeft size={18} />
            <span>Continue Shopping</span>
          </Link>
        </div>
      </section>

      <section className="cart-main">
        <div className="cart-container">
          <div className="cart-title-row">
            <div className="title-icon">
              <ShoppingCart size={32} />
            </div>
            <div>
              <h1>Your Shopping Bag</h1>
              <p>{cart.length} curated masterpieces selected</p>
            </div>
          </div>

          {cart.length > 0 ? (
            <div className="cart-layout">
              <div className="items-column">
                {cart.map((item) => (
                  <div key={item.id} className="cart-item-card">
                    <div className="item-img">
                      <img src={item.image} alt={item.name} />
                    </div>
                    <div className="item-info">
                      <div className="info-top">
                        <span className="seller-tag">{item.seller}</span>
                        <h3>{item.name}</h3>
                      </div>

                      <div className="info-bottom">
                        <div className="qty-picker">
                          <button
                            onClick={() => updateQuantity(item.id, -1)}
                            disabled={item.quantity <= 1}
                          >
                            <Minus size={14} />
                          </button>
                          <span>{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.id, 1)}
                            disabled={item.quantity >= item.stock}
                          >
                            <Plus size={14} />
                          </button>
                        </div>

                        <div className="price-display">
                          <span className="unit-price">
                            PKR {(item.price || 0).toLocaleString()}
                          </span>
                          <span className="total-price">
                            PKR{" "}
                            {(
                              (item.price || 0) * (item.quantity || 1)
                            ).toLocaleString()}
                          </span>
                        </div>

                        <button
                          className="delete-btn"
                          onClick={() => removeFromCart(item.id)}
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="summary-column">
                <div className="summary-card">
                  <h2>Order Summary</h2>

                  {/* Promo Form */}
                  <form
                    onSubmit={handleSubmit(onPromoSubmit)}
                    className="promo-form"
                  >
                    <label>Have a Promo Code?</label>
                    <div className="promo-input-group">
                      <div className="input-with-icon">
                        <Ticket size={16} className="t-icon" />
                        <input
                          {...register("promoCode")}
                          placeholder="Enter code..."
                          className={errors.promoCode ? "error" : ""}
                        />
                      </div>
                      <button type="submit" disabled={isSubmitting}>
                        {isSubmitting ? "..." : "Apply"}
                      </button>
                    </div>
                    {errors.promoCode && (
                      <span className="err-hint">
                        {errors.promoCode.message}
                      </span>
                    )}
                    {appliedPromo && (
                      <div className="promo-success">
                        <CheckCircle2 size={14} /> Code {appliedPromo} applied!
                      </div>
                    )}
                  </form>

                  <div className="calc-rows">
                    <div className="calc-row">
                      <span>Subtotal</span>
                      <span>PKR {(subtotal || 0).toLocaleString()}</span>
                    </div>
                    {discountAmount > 0 && (
                      <div className="calc-row discount">
                        <span>Discount (Promo)</span>
                        <span>
                          - PKR {(discountAmount || 0).toLocaleString()}
                        </span>
                      </div>
                    )}
                    <div className="calc-row">
                      <span>Delivery</span>
                      <span>
                        {deliveryCharges === 0
                          ? "FREE"
                          : `PKR ${(deliveryCharges || 0).toLocaleString()}`}
                      </span>
                    </div>
                    <div className="total-divider"></div>
                    <div className="calc-row grand-total">
                      <span>Grand Total</span>
                      <span>PKR {(total || 0).toLocaleString()}</span>
                    </div>
                  </div>

                  {subtotal < 5000 && (
                    <div className="delivery-tip">
                      <AlertCircle size={14} />
                      Add PKR{" "}
                      {Math.max(
                        0,
                        5000 - (subtotal || 0),
                      ).toLocaleString()} for <strong>FREE Delivery</strong>
                    </div>
                  )}

                  <Link to="/market/marketplace/checkout" className="checkout-action">
                    Proceed to Payment
                    <ArrowRight size={20} />
                  </Link>

                  <div className="trust-badges">
                    <span>
                      <CheckCircle2 size={12} /> Secure Checkout
                    </span>
                    <span>
                      <CheckCircle2 size={12} /> 7-Day Returns
                    </span>
                    <span>
                      <CheckCircle2 size={12} /> Cash on Delivery
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="empty-state">
              <ShoppingBag size={100} strokeWidth={1} />
              <h2>Your bag is whispering for treasures</h2>
              <p>
                Explore our artisan collections and add masterpieces to your
                cart.
              </p>
              <Link to="/market/markethomepage" className="browse-link">
                Start Hunting
              </Link>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export { ShoppingCartPage };
