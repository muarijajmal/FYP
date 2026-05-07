import React from "react";
import { 
  TrendingUp, 
  Calendar, 
  ShoppingBag, 
  Clock, 
  CheckCircle,
  ArrowRight,
  Star
} from "lucide-react";
import "./ClientOverview.css";

const ClientOverview = ({ setActivePage, cart = [] }) => {
  const stats = [
    { label: "Active Services", value: "3", icon: Clock, color: "blue", link: "bookings" },
    { label: "Marketplace Orders", value: "12", icon: ShoppingBag, color: "green", link: "orders" },
    { label: "Items in Cart", value: cart.length.toString(), icon: ShoppingBag, color: "purple", link: "cart" },
    { label: "Saved Providers", value: "8", icon: Star, color: "orange", link: "saved" },
  ];

  return (
    <div className="overview-container">
      <div className="overview-header">
        <h1>Welcome Back, Muarij!</h1>
        <p>Here's what's happening with your services today.</p>
      </div>

      <div className="stats-grid">
        {stats.map((stat, i) => (
          <div key={i} className="stat-card" onClick={() => setActivePage(stat.link)} style={{ cursor: 'pointer' }}>
            <div className={`stat-icon-box ${stat.color}`}>
              <stat.icon size={24} />
            </div>
            <div className="stat-info">
              <h3>{stat.value}</h3>
              <p>{stat.label}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="main-grid">
        {/* RECENT BOOKINGS */}
        <div className="content-card">
          <div className="card-header">
            <h2>Upcoming Services</h2>
            <button className="view-all" onClick={() => setActivePage("bookings")}>
              View All <ArrowRight size={16} />
            </button>
          </div>
          <div className="card-body">
            <div className="list-item" onClick={() => setActivePage("bookings")} style={{ cursor: 'pointer' }}>
              <div className="item-icon cleaning">🧹</div>
              <div className="item-details">
                <p className="item-name">Deep House Cleaning</p>
                <p className="item-meta">By Sparkle Pro • Tomorrow at 10:00 AM</p>
              </div>
              <span className="status-pill pending">Pending</span>
            </div>
            <div className="list-item" onClick={() => setActivePage("bookings")} style={{ cursor: 'pointer' }}>
              <div className="item-icon garden">🌿</div>
              <div className="item-details">
                <p className="item-name">Lawn Maintenance</p>
                <p className="item-meta">By GreenThumb • March 12 at 2:00 PM</p>
              </div>
              <span className="status-pill confirmed">Confirmed</span>
            </div>
          </div>
        </div>

        {/* RECENT ORDERS */}
        <div className="content-card">
          <div className="card-header">
            <h2>Marketplace Orders</h2>
            <button className="view-all" onClick={() => setActivePage("orders")}>
              View All <ArrowRight size={16} />
            </button>
          </div>
          <div className="card-body">
            <div className="list-item" onClick={() => setActivePage("orders")} style={{ cursor: 'pointer' }}>
              <div className="item-icon shop">🏺</div>
              <div className="item-details">
                <p className="item-name">Handmade Ceramic Vase</p>
                <p className="item-meta">Order #MP-9921 • Delivered</p>
              </div>
              <span className="status-pill success"><CheckCircle size={14} /> Received</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export  {ClientOverview};
