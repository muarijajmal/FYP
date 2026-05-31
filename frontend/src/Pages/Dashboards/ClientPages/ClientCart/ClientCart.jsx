import React from "react";
import { ShoppingCart, Trash2, Plus, Minus, ArrowRight } from "lucide-react";
import "./ClientCart.css";
import { useNavigate } from "react-router-dom";

const ClientCart = ({ cart, setCart, setActivePage }) => {
  const navigate = useNavigate();
  const updateQuantity = (id, delta) => {
    setCart(cart.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const removeItem = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  const calculateTotal = () => {
    return cart.reduce((acc, item) => {
      const price = parseFloat(item.price.replace("$", ""));
      return acc + (price * item.quantity);
    }, 0).toFixed(2);
  };

  return (
    <div className="cart-page">
      <div className="page-header">
        <h1>My Shopping Cart</h1>
        <p>Review your items and proceed to checkout.</p>
      </div>

      <div className="cart-container">
        {cart.length === 0 ? (
          <div className="empty-cart">
            <div className="empty-icon">
              <ShoppingCart size={48} />
            </div>
            <h2>Your cart is empty</h2>
            <p>Looks like you haven't added anything to your cart yet.</p>
            <button className="btn-browse" onClick={() => setActivePage("saved")}>
              Browse Saved Items
            </button>
          </div>
        ) : (
          <div className="cart-grid">
            <div className="cart-items-list">
              {cart.map(item => (
                <div key={item.id} className="cart-item-card">
                  <div className="item-visual">
                    <span className="emoji">{item.img}</span>
                  </div>
                  <div className="item-details">
                    <h3>{item.name}</h3>
                    <p className="item-price-unit">{item.price}</p>
                  </div>
                  <div className="quantity-controls">
                    <button onClick={() => updateQuantity(item.id, -1)}>
                      <Minus size={16} />
                    </button>
                    <span>{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, 1)}>
                      <Plus size={16} />
                    </button>
                  </div>
                  <div className="item-total">
                    ${(parseFloat(item.price.replace("$", "")) * item.quantity).toFixed(2)}
                  </div>
                  <button className="remove-btn" onClick={() => removeItem(item.id)}>
                    <Trash2 size={18} />
                  </button>
                </div>
              ))}
            </div>

            <div className="cart-summary">
              <h2>Order Summary</h2>
              <div className="summary-row">
                <span>Subtotal</span>
                <span>${calculateTotal()}</span>
              </div>
              <div className="summary-row">
                <span>Shipping</span>
                <span className="free">FREE</span>
              </div>
              <hr />
              <div className="summary-row total">
                <span>Total</span>
                <span>${calculateTotal()}</span>
              </div>
              <button className="checkout-btn" onClick={() => navigate("/market/marketplace/checkout")}>
                Checkout Now
                <ArrowRight size={18} />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export  {ClientCart};
