import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
  ArrowLeft,
  MapPin,
  Phone,
  User,
  CreditCard,
  Package,
  Truck,
  ShieldCheck,
  Gift,
  Clock,
  ChevronRight,
  CheckCircle2,
  AlertCircle,
  Mail,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../../contexts/CartContext";
import "./CheckoutPage.css";
import axios from "axios";
import { backend_Url } from "../../../../Config";

// Zod Schema for Checkout Validation
const checkoutSchema = z.object({
  fullName: z.string().min(3, "Name must be at least 3 characters"),
  phone: z
    .string()
    .regex(/^03\d{9}$/, "Invalid Pakistani format (03XXXXXXXXX)"),
  email: z.string().email("Invalid email address").optional().or(z.literal("")),
  address: z.string().min(10, "Address is too short"),
  city: z.string().min(1, "Please select a city"),
  postalCode: z.string().min(4, "Postal code must be 4 digits").max(4),
  deliveryWindow: z.enum(["anytime", "morning", "afternoon", "evening"]),
  isGift: z.boolean().default(false),
  giftMessage: z.string().max(200, "Message too long").optional(),
  paymentMethod: z.enum(["cod"]),
  terms: z.literal(true, {
    errorMap: () => ({ message: "You must accept the terms" }),
  }),
});

const CheckoutPage = () => {
  const navigate = useNavigate();
  const { cart, cartTotal, clearCart } = useCart();
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    trigger,
    watch,
    formState: { errors, isValid },
  } = useForm({
    resolver: zodResolver(checkoutSchema),
    mode: "onChange",
    defaultValues: {
      deliveryWindow: "anytime",
      isGift: false,
      paymentMethod: "cod",
      city: "",
    },
  });

  const getToken = () => localStorage.getItem("token");

  const isGift = watch("isGift");
  const subtotal = cartTotal;
  const deliveryCharges = subtotal > 5000 ? 0 : 200;
  const total = subtotal + deliveryCharges;

  const nextStep = async () => {
    let fieldsToValidate = [];
    if (step === 1) {
      fieldsToValidate = [
        "fullName",
        "phone",
        "email",
        "address",
        "city",
        "postalCode",
        "deliveryWindow",
      ];
    } else if (step === 2) {
      fieldsToValidate = ["isGift", "giftMessage", "terms"];
    }

    const isStepValid = await trigger(fieldsToValidate);
    if (isStepValid) {
      setStep((prev) => prev + 1);
      window.scrollTo(0, 0);
    }
  };

  const prevStep = () => {
    setStep((prev) => prev - 1);
    window.scrollTo(0, 0);
  };

  const onFinalSubmit = async (data) => {
    setIsSubmitting(true);
    try {
      const token = getToken();
      if (!token) {
        alert("Please log in to place your order.");
        navigate("/login");
        return;
      }

      // Generate unique order ID
      const orderId =
        "ORD-" +
        Date.now() +
        "-" +
        Math.random().toString(36).substr(2, 6).toUpperCase();

      const orderData = {
        orderId: orderId,
        fullName: data.fullName,
        phone: data.phone,
        email: data.email || "",
        address: data.address,
        city: data.city,
        postalCode: data.postalCode,
        deliveryWindow: data.deliveryWindow,
        isGift: data.isGift,
        giftMessage: data.giftMessage || "",
        paymentMethod: data.paymentMethod,
        items: cart.map((item) => ({
          id: item.id,
          name: item.name,
          price: item.price,
          quantity: item.quantity,
          image: item.image,
        })),
        subtotal: subtotal,
        deliveryCharges: deliveryCharges,
        total: total,
        status: "Processing",
      };

      console.log("Sending order data:", orderData);
      console.log("Order Placed:", data, "Items:", cart);
      const res = await axios.post(
        `${backend_Url}/api/client/orders`,
        orderData,
        {
          headers: {
            "x-auth-token": token,
          },
        },
      );
      clearCart();
      navigate("/dashboard/client");

      if (res.data && res.data.success) {
        clearCart();
        alert(`Order placed successfully! Order ID: ${orderId}`);
      } else {
        alert("Failed to place order. Please try again.");
      }
    } catch (error) {
      console.error("Order submission error:", error);
      const errorMsg =
        error.response?.data?.message || error.message || "Error placing order";
      alert(errorMsg);
    }
  };
  if (cart.length === 0 && step !== 4) {
    return (
      <div className="empty-checkout">
        <Package size={80} strokeWidth={1} />
        <h2>Your bag is empty</h2>
        <p>Add some artisanal treasures before checking out.</p>
        <Link to="/market/markethomepage" className="browse-link">
          Back to Marketplace
        </Link>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <section className="checkout-header">
        <div className="checkout-container">
          <Link to="/market/marketplace/cart" className="back-link">
            <ArrowLeft size={18} />
            <span>Return to Bag</span>
          </Link>
        </div>
      </section>

      <section className="checkout-main">
        <div className="checkout-container">
          <header className="page-title">
            <h1>Secure Checkout</h1>
            <p>Finalizing your exquisite selection</p>
          </header>

          {/* Stepper */}
          <div className="checkout-stepper">
            {[
              { n: 1, l: "Shipping", i: MapPin },
              { n: 2, l: "Preferences", i: Gift },
              { n: 3, l: "Payment", i: CreditCard },
            ].map((s) => (
              <div
                key={s.n}
                className={`step ${step >= s.n ? "active" : ""} ${step > s.n ? "completed" : ""}`}
              >
                <div className="step-icon">
                  {step > s.n ? <CheckCircle2 size={16} /> : <s.i size={16} />}
                </div>
                <span className="step-label">{s.l}</span>
                {s.n < 3 && <div className="step-line" />}
              </div>
            ))}
          </div>

          <div className="checkout-layout">
            <div className="form-column">
              <form
                onSubmit={handleSubmit(onFinalSubmit)}
                className="checkout-multi-form"
              >
                {/* STEP 1: SHIPPING */}
                <div
                  className={`form-section ${step === 1 ? "visible" : "hidden"}`}
                >
                  <div className="section-head">
                    <MapPin size={24} />
                    <h2>Shipping Logistics</h2>
                  </div>

                  <div className="nested-grid">
                    <div className="input-group">
                      <label>
                        <User size={14} /> Full Name
                      </label>
                      <input
                        {...register("fullName")}
                        placeholder="e.g. Abdullah Khan"
                        className={errors.fullName ? "error" : ""}
                      />
                      {errors.fullName && (
                        <p className="field-err">{errors.fullName.message}</p>
                      )}
                    </div>

                    <div className="input-group">
                      <label>
                        <Phone size={14} /> Phone (WhatsApp preferred)
                      </label>
                      <input
                        {...register("phone")}
                        placeholder="03XXXXXXXXX"
                        className={errors.phone ? "error" : ""}
                      />
                      {errors.phone && (
                        <p className="field-err">{errors.phone.message}</p>
                      )}
                    </div>

                    <div className="input-group full-width">
                      <label>
                        <Mail size={14} /> Email Address (For tracking)
                      </label>
                      <input
                        {...register("email")}
                        placeholder="you@domain.com"
                        className={errors.email ? "error" : ""}
                      />
                      {errors.email && (
                        <p className="field-err">{errors.email.message}</p>
                      )}
                    </div>

                    <div className="input-group full-width">
                      <label>
                        <MapPin size={14} /> Delivery Address
                      </label>
                      <textarea
                        {...register("address")}
                        placeholder="House #, Street name, Famous landmark..."
                        className={errors.address ? "error" : ""}
                      />
                      {errors.address && (
                        <p className="field-err">{errors.address.message}</p>
                      )}
                    </div>

                    <div className="input-group">
                      <label>City</label>
                      <select
                        {...register("city")}
                        className={errors.city ? "error" : ""}
                      >
                        <option value="">Select Area...</option>
                        <option value="FourSeason">Four Season</option>
                        <option value="SaghalCity">Saghal City</option>
                        <option value="CancelView">Cancel View</option>
                        <option value="Dasoha">Dasoha</option>
                        <option value="Jahnagir">Jahnagir Kalan</option>
                        <option value="Allied">Allied Housing</option>
                        <option value="Valancia">Valancia Garden</option>
                        <option value="ByPass">By Pass</option>
                      </select>
                      {errors.city && (
                        <p className="field-err">{errors.city.message}</p>
                      )}
                    </div>

                    <div className="input-group">
                      <label>Postal Code</label>
                      <input
                        {...register("postalCode")}
                        placeholder="54000"
                        className={errors.postalCode ? "error" : ""}
                      />
                      {errors.postalCode && (
                        <p className="field-err">{errors.postalCode.message}</p>
                      )}
                    </div>
                  </div>

                  <div className="delivery-pref">
                    <h3>
                      <Clock size={18} /> Preferred Delivery Window
                    </h3>
                    <div className="pref-options">
                      {[
                        { v: "anytime", l: "Anytime", d: "Standard delivery" },
                        { v: "morning", l: "Morning", d: "8 AM - 12 PM" },
                        { v: "afternoon", l: "Afternoon", d: "12 PM - 5 PM" },
                        { v: "evening", l: "Evening", d: "5 PM - 9 PM" },
                      ].map((opt) => (
                        <label key={opt.v} className="pref-card">
                          <input
                            type="radio"
                            value={opt.v}
                            {...register("deliveryWindow")}
                          />
                          <div className="pref-content">
                            <span className="pref-label">{opt.l}</span>
                            <span className="pref-desc">{opt.d}</span>
                          </div>
                        </label>
                      ))}
                    </div>
                  </div>

                  <button type="button" onClick={nextStep} className="next-btn">
                    Review Preferences <ChevronRight size={18} />
                  </button>
                </div>

                {/* STEP 2: PREFERENCES */}
                <div
                  className={`form-section ${step === 2 ? "visible" : "hidden"}`}
                >
                  <div className="section-head">
                    <Gift size={24} />
                    <h2>Elite Experience</h2>
                  </div>

                  <div className="gift-toggle-box">
                    <div className="toggle-main">
                      <div className="toggle-info">
                        <Gift className="icon-glow" />
                        <div>
                          <h4>Is this a gift?</h4>
                          <p>
                            We'll add premium packaging and remove price tags.
                          </p>
                        </div>
                      </div>
                      <label className="switch">
                        <input type="checkbox" {...register("isGift")} />
                        <span className="slider round"></span>
                      </label>
                    </div>

                    {isGift && (
                      <div className="gift-message-area animate-fade">
                        <label>Your Personal Message (max 200 chars)</label>
                        <textarea
                          {...register("giftMessage")}
                          placeholder="Write something beautiful..."
                        />
                        {errors.giftMessage && (
                          <p className="field-err">
                            {errors.giftMessage.message}
                          </p>
                        )}
                      </div>
                    )}
                  </div>

                  <div className="terms-opt-in">
                    <label className="checkbox-container">
                      <input type="checkbox" {...register("terms")} />
                      <span className="checkmark"></span>
                      <span className="terms-text">
                        I agree to the <strong>EliteHome</strong> Privacy Policy
                        and Terms of Services.
                      </span>
                    </label>
                    {errors.terms && (
                      <p className="field-err">{errors.terms.message}</p>
                    )}
                  </div>

                  <div className="btn-row">
                    <button
                      type="button"
                      onClick={prevStep}
                      className="back-btn"
                    >
                      Back
                    </button>
                    <button
                      type="button"
                      onClick={nextStep}
                      className="next-btn"
                    >
                      Continue to Payment
                    </button>
                  </div>
                </div>

                {/* STEP 3: PAYMENT */}
                <div
                  className={`form-section ${step === 3 ? "visible" : "hidden"}`}
                >
                  <div className="section-head">
                    <CreditCard size={24} />
                    <h2>Secured Payment</h2>
                  </div>

                  <div className="payment-options">
                    <label
                      className={`payment-card cod ${watch("paymentMethod") === "cod" ? "selected" : ""}`}
                    >
                      <input
                        type="radio"
                        value="cod"
                        {...register("paymentMethod")}
                      />
                      <div className="pay-icon">
                        <Package size={24} />
                      </div>
                      <div className="pay-info">
                        <h3>Cash on Delivery</h3>
                        <p>Pay when our curator delivers to your door.</p>
                      </div>
                      <div className="selection-indicator">
                        <CheckCircle2 size={16} />
                      </div>
                    </label>
                  </div>

                  <div className="payment-notice">
                    <ShieldCheck size={16} />
                    <span>
                      Your transaction is encrypted and protected by
                      EliteSecurity™ protocols.
                    </span>
                  </div>

                  <div className="btn-row">
                    <button
                      type="button"
                      onClick={prevStep}
                      className="back-btn"
                    >
                      Review Order
                    </button>
                    <button type="submit" className="final-btn">
                      Place Order - PKR {total.toLocaleString()}
                    </button>
                  </div>
                </div>
              </form>
            </div>

            {/* Sidebar Summary */}
            <div className="summary-column">
              <div className="order-summary-box">
                <h2>Cart Resumé</h2>
                <div className="mini-item-list">
                  {cart.map((item) => (
                    <div key={item.id} className="mini-item">
                      <div className="mini-img">
                        <img src={item.image} alt={item.name} />
                        <span className="qty-tag">{item.quantity}</span>
                      </div>
                      <div className="mini-details">
                        <h4>{item.name}</h4>
                        <p>{item.seller}</p>
                      </div>
                      <span className="mini-price">
                        PKR {(item.price * item.quantity).toLocaleString()}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="summary-calc">
                  <div className="calc-line">
                    <span>Subtotal</span>
                    <span>PKR {subtotal.toLocaleString()}</span>
                  </div>
                  <div className="calc-line">
                    <span>Delivery</span>
                    <span className={deliveryCharges === 0 ? "free" : ""}>
                      {deliveryCharges === 0
                        ? "Complimentary"
                        : `PKR ${deliveryCharges}`}
                    </span>
                  </div>
                  <div className="total-line">
                    <span>Grand Total</span>
                    <span>PKR {total.toLocaleString()}</span>
                  </div>
                </div>

                {subtotal < 5000 && (
                  <div className="upsell-hint">
                    <AlertCircle size={14} />
                    <span>
                      Add PKR {(5000 - subtotal).toLocaleString()} for{" "}
                      <strong>FREE</strong> shipping
                    </span>
                  </div>
                )}
              </div>

              <div className="trust-column">
                <div className="trust-item">
                  <Truck size={18} />
                  <div>
                    <h5>Elite Logistics</h5>
                    <p>White-glove delivery experience guaranteed.</p>
                  </div>
                </div>
                <div className="trust-item">
                  <ShieldCheck size={18} />
                  <div>
                    <h5>Buyer Protection</h5>
                    <p>7-day full refund for any artisan disputes.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export { CheckoutPage };
