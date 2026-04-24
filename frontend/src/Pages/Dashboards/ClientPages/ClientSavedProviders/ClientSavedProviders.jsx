import React, { useState } from "react";
import {
  Heart,
  Trash2,
  ShoppingCart,
  Sparkles,
  Clock,
  Star,
  Eye,
} from "lucide-react";
import "./ClientSavedProviders.css";

const ClientSavedProviders = () => {
  const [savedItems, setSavedItems] = useState([
    {
      id: 1,
      type: "product",
      name: "Handmade Ceramic Bowl",
      seller: "Sarah's Pottery",
      price: "$32.00",
      addedDate: "Feb 28, 2026",
    },
    {
      id: 2,
      type: "product",
      name: "Organic Lavender Soap",
      seller: "Natural Beauty Co",
      price: "$15.00",
      addedDate: "Feb 25, 2026",
    },
    {
      id: 3,
      type: "service",
      name: "Deep Cleaning Service",
      provider: "Sparkle Clean Pro",
      price: "$120/session",
      addedDate: "Feb 20, 2026",
    },
    {
      id: 4,
      type: "product",
      name: "Macramé Wall Hanging",
      seller: "Boho Crafts",
      price: "$48.00",
      addedDate: "Feb 18, 2026",
    },
  ]);

  const handleRemove = (id) => {
    setSavedItems(savedItems.filter((item) => item.id !== id));
  };

  const handleAddToCart = (item) => {
    alert(
      `Add "${item.name}" to cart - Functionality to add item to shopping cart`,
    );
  };

  const handleBookNow = (item) => {
    alert(`Book "${item.name}" - Functionality to book this service`);
  };

  const handleBrowseMarketplace = () => {
    alert("Browse Marketplace - Navigate to marketplace page");
  };

  const handleViewDetails = (item) => {
    alert(`View details for "${item.name}"`);
  };

  return (
    <>
      <main className="client_saved_main">
        {/* Header */}
        <header className="client_saved_header">
          <h1 className="client_saved_title">Saved Items</h1>
          <p className="client_saved_subtitle">
            Your favorite products and services
          </p>
        </header>

        {savedItems.length === 0 ? (
          <div className="client_empty_state">
            <div className="client_empty_icon_wrapper">
              <Heart className="client_empty_icon" />
            </div>
            <h3 className="client_empty_title">No Saved Items</h3>
            <p className="client_empty_text">
              Start saving your favorite products and services
            </p>
            <button
              onClick={handleBrowseMarketplace}
              className="client_empty_btn"
            >
              Browse Marketplace
            </button>
          </div>
        ) : (
          <>
            {/* Stats Cards */}
            <section className="client_saved_stats">
              <div className="client_stats_grid">
                <div className="client_stat_card">
                  <div className="client_stat_icon client_stat_icon_pink">
                    <Heart className="client_stat_icon_svg" />
                  </div>
                  <div>
                    <h3 className="client_stat_value">{savedItems.length}</h3>
                    <p className="client_stat_label">Total Saved</p>
                  </div>
                </div>

                <div className="client_stat_card">
                  <div className="client_stat_icon client_stat_icon_blue">
                    <ShoppingCart className="client_stat_icon_svg" />
                  </div>
                  <div>
                    <h3 className="client_stat_value">
                      {savedItems.filter((i) => i.type === "product").length}
                    </h3>
                    <p className="client_stat_label">Products</p>
                  </div>
                </div>

                <div className="client_stat_card">
                  <div className="client_stat_icon client_stat_icon_purple">
                    <Sparkles className="client_stat_icon_svg" />
                  </div>
                  <div>
                    <h3 className="client_stat_value">
                      {savedItems.filter((i) => i.type === "service").length}
                    </h3>
                    <p className="client_stat_label">Services</p>
                  </div>
                </div>
              </div>
            </section>

            {/* Saved Items Grid */}
            <section className="client_saved_grid_section">
              <div className="client_grid_header">
                <h2 className="client_grid_title">Your Favorites</h2>
                <span className="client_grid_count">
                  {savedItems.length} items
                </span>
              </div>
              <div className="client_items_grid">
                {savedItems.map((item) => (
                  <article key={item.id} className="client_item_card">
                    <div className="client_item_image">
                      <div className="client_image_placeholder">
                        {item.type === "product" ? (
                          <ShoppingCart
                            size={40}
                            className="client_placeholder_icon"
                          />
                        ) : (
                          <Sparkles
                            size={40}
                            className="client_placeholder_icon"
                          />
                        )}
                      </div>
                      <button
                        onClick={() => handleRemove(item.id)}
                        className="client_remove_btn"
                        aria-label="Remove from saved"
                      >
                        <Heart className="client_heart_icon" />
                      </button>
                      <span
                        className={`client_item_badge ${item.type === "product" ? "product" : "service"}`}
                      >
                        {item.type === "product" ? "Product" : "Service"}
                      </span>
                    </div>
                    <div className="client_item_info">
                      <h3 className="client_item_name">{item.name}</h3>
                      <p className="client_item_provider">
                        {item.type === "product"
                          ? `by ${item.seller}`
                          : item.provider}
                      </p>
                      <div className="client_item_price_row">
                        <span className="client_item_price">{item.price}</span>
                        <span className="client_item_date">
                          <Clock size={12} />
                          Added {item.addedDate}
                        </span>
                      </div>
                      <div className="client_item_actions">
                        <button
                          onClick={() =>
                            item.type === "product"
                              ? handleAddToCart(item)
                              : handleBookNow(item)
                          }
                          className="client_btn_primary"
                        >
                          {item.type === "product" ? "Add to Cart" : "Book Now"}
                        </button>
                        <button
                          onClick={() => handleViewDetails(item)}
                          className="client_btn_outline"
                        >
                          <Eye size={16} />
                          Details
                        </button>
                        <button
                          onClick={() => handleRemove(item.id)}
                          className="client_btn_danger"
                          aria-label="Remove"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            {/* Recommendations Section */}
            <section className="client_recommendations">
              <div className="client_recommendations_header">
                <Sparkles className="client_recommendations_icon" />
                <h3>You May Also Like</h3>
              </div>
              <div className="client_recommendations_grid">
                <div className="client_recommendation_card">
                  <div className="client_recommendation_image"></div>
                  <h4>Handmade Wool Blanket</h4>
                  <p>$65.00</p>
                  <button className="client_recommendation_btn">
                    View Product
                  </button>
                </div>
                <div className="client_recommendation_card">
                  <div className="client_recommendation_image"></div>
                  <h4>Premium Carpet Cleaning</h4>
                  <p>$89/session</p>
                  <button className="client_recommendation_btn">
                    Book Now
                  </button>
                </div>
                <div className="client_recommendation_card">
                  <div className="client_recommendation_image"></div>
                  <h4>Ceramic Coffee Mug Set</h4>
                  <p>$28.00</p>
                  <button className="client_recommendation_btn">
                    View Product
                  </button>
                </div>
              </div>
            </section>
          </>
        )}
      </main>
    </>
  );
};

export { ClientSavedProviders };
