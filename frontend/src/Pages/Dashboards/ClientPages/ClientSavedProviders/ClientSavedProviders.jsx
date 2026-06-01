import React, { useState } from "react";
import { Heart, Star, ShoppingCart, User, Briefcase, MapPin, Phone } from "lucide-react";
import "./ClientSavedItems.css"; // CSS same file use karo

const ClientSavedProviders = ({ cart, setCart }) => {
  const [providers, setProviders] = useState([
    { 
      id: 1, 
      name: "Sparkle Pro Cleaning", 
      service: "House Cleaning",
      price: "2500 per visit", 
      rating: 4.9, 
      img: "🧹",
      location: "Faisalabad",
      experience: "5 years"
    },
    { 
      id: 2, 
      name: "GreenThumb Gardens", 
      service: "Lawn Maintenance",
      price: "1500 per visit", 
      rating: 4.8, 
      img: "🌿",
      location: "Faisalabad",
      experience: "8 years"
    },
    { 
      id: 3, 
      name: "Elite Fumigation", 
      service: "Pest Control",
      price: "6000 per visit", 
      rating: 4.7, 
      img: "🪳",
      location: "Faisalabad",
      experience: "10 years"
    },
    { 
      id: 4, 
      name: "Royal Electricians", 
      service: "Electrical Work",
      price: "2500 per visit", 
      rating: 4.9, 
      img: "⚡",
      location: "Faisalabad",
      experience: "7 years"
    },
  ]);

  const [addingId, setAddingId] = useState(null);

  const removeSaved = (id) => {
    setProviders(providers.filter((provider) => provider.id !== id));
  };

  // Service book karne ke liye (add to cart ki jagah)
  const bookService = (provider) => {
    setAddingId(provider.id);

    // Check if already booked
    if (cart.find((c) => c.id === provider.id)) {
      setAddingId(null);
      // alert(`${provider.name} is already in your bookings!`);

      return;
    }

    setTimeout(() => {
      setAddingId(null);
      setCart([...cart, { 
        ...provider, 
        quantity: 1,
        bookingDate: new Date().toLocaleDateString()
      }]);
      alert(`${provider.name} booked successfully!`);
    }, 600);
  };

  return (
    <div className="saved-page">
      <div className="page-header">
        <h1>
          Saved Providers
          {cart.length > 0 && (
            <span className="cart-badge">({cart.length} booked)</span>
          )}
        </h1>
        <p>Your favorite service providers from our elite network.</p>
      </div>

      <div className="saved-items-grid">
        {providers.length === 0 ? (
          <div className="empty-state">No saved providers found.</div>
        ) : (
          providers.map((provider) => (
            <div key={provider.id} className="item-card">
              <div className="item-visual">
                <span className="emoji-view">{provider.img}</span>
                <button
                  className="heart-btn active"
                  onClick={() => removeSaved(provider.id)}
                  title="Remove from saved"
                >
                  <Heart size={18} fill="#ef4444" color="#ef4444" />
                </button>
              </div>
              <div className="item-info">
                <div className="item-title-row">
                  <div>
                    <h3>{provider.name}</h3>
                    <p className="provider-service">{provider.service}</p>
                  </div>
                  <span className="price">{provider.price}</span>
                </div>
                
                {/* Rating */}
                <div className="rating">
                  <Star size={14} fill="#f59e0b" color="#f59e0b" />
                  <span>{provider.rating}</span>
                  <span className="rating-count">({provider.experience} exp)</span>
                </div>
                
                {/* Location */}
                <div className="provider-location">
                  <MapPin size={12} />
                  <span>{provider.location}</span>
                </div>
                
                <button
                  className={`add-to-cart ${addingId === provider.id ? "loading" : ""}`}
                  onClick={() => bookService(provider)}
                  disabled={addingId === provider.id}
                >
                  {addingId === provider.id ? (
                    "Booking..."
                  ) : (
                    <>
                      <Briefcase size={16} />
                      Book Service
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

export { ClientSavedProviders };