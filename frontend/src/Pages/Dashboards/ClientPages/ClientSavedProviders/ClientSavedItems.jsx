import React, { useState } from "react";
import { Heart, Star, ShoppingCart } from "lucide-react";
import "./ClientSavedItems.css";

const ClientSavedItems = ({ cart, setCart }) => {
  const [items, setItems] = useState([
    { id: 1, name: "Luxury Bath Set", price: "$24.00", rating: 4.8, img: "🛁" },
    {
      id: 2,
      name: "Eco Cleaning Kit",
      price: "$18.50",
      rating: 4.9,
      img: "📦",
    },
    { id: 3, name: "Silk Pillowcase", price: "$35.00", rating: 4.7, img: "🛏️" },
  ]);

  const [addingId, setAddingId] = useState(null);

  const removeSaved = (id) => {
    setItems(items.filter((item) => item.id !== id));
  };

  const addToCart = (item) => {
    setAddingId(item.id);

    // Check if already in cart
    if (cart.find((c) => c.id === item.id)) {
      setAddingId(null);
      alert(`${item.name} is already in your cart!`);
      return;
    }

    // Simulate API call
    setTimeout(() => {
      setAddingId(null);
      setCart([...cart, { ...item, quantity: 1 }]);
      alert(`${item.name} added to your cart successfully!`);
    }, 600);
  };

  return (
    <div className="saved-page">
      <div className="page-header">
        <h1>
          Saved Items{" "}
          {cart.length > 0 && (
            <span className="cart-badge">({cart.length} in cart)</span>
          )}
        </h1>
        <p>Your favorite products from our home marketplace.</p>
      </div>

      <div className="saved-items-grid">
        {items.length === 0 ? (
          <div className="empty-state">No saved items found.</div>
        ) : (
          items.map((item) => (
            <div key={item.id} className="item-card">
              <div className="item-visual">
                <span className="emoji-view">{item.img}</span>
                <button
                  className="heart-btn active"
                  onClick={() => removeSaved(item.id)}
                  title="Remove from saved"
                >
                  <Heart size={18} fill="#ef4444" color="#ef4444" />
                </button>
              </div>
              <div className="item-info">
                <div className="item-title-row">
                  <h3>{item.name}</h3>
                  <span className="price">{item.price}</span>
                </div>
                <div className="rating">
                  <Star size={14} fill="#f59e0b" color="#f59e0b" />
                  <span>{item.rating}</span>
                </div>
                <button
                  className={`add-to-cart ${addingId === item.id ? "loading" : ""}`}
                  onClick={() => addToCart(item)}
                  disabled={addingId === item.id}
                >
                  {addingId === item.id ? (
                    "Adding..."
                  ) : (
                    <>
                      <ShoppingCart size={16} />
                      Add to Cart
                    </>
                  )}
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export { ClientSavedItems };
