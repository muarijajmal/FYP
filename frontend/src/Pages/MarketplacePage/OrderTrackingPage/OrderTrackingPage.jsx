import React from "react";
import { useParams, Link } from "react-router-dom";
import {
  CheckCircle2,
  Package,
  Truck,
  MapPin,
  Home,
  ArrowLeft,
  Calendar,
  Clock,
  Phone,
  ExternalLink,
} from "lucide-react";
import "./OrderTrackingPage.css";

const OrderTrackingPage = () => {
  const { orderId } = useParams();

  // Mock tracking data
  const orderData = {
    orderId: orderId || "ELITE-829X10",
    status: "dispatched", // pending, processing, dispatched, delivered
    placementDate: "Oct 24, 2026",
    estimatedDelivery: "Oct 27, 2026",
    timeline: [
      {
        status: "Order Placed",
        date: "Oct 24, 2026",
        time: "10:30 AM",
        active: true,
      },
      {
        status: "Processing",
        date: "Oct 24, 2026",
        time: "02:15 PM",
        active: true,
      },
      {
        status: "Dispatched",
        date: "Oct 25, 2026",
        time: "09:00 AM",
        active: true,
      },
      {
        status: "Out for Delivery",
        date: "Expected Oct 27",
        time: "Pending",
        active: false,
      },
      {
        status: "Delivered",
        date: "Expected Oct 27",
        time: "Pending",
        active: false,
      },
    ],
  };

  return (
    <div className="tracking-page">
      <section className="tracking-header">
        <div className="tracking-container">
          <Link to="/market/markethomepage" className="back-link">
            <Home size={18} />
            <span>Market Overview</span>
          </Link>
        </div>
      </section>

      <section className="tracking-main">
        <div className="tracking-container">
          <div className="success-hero">
            <div className="hero-icon">
              <CheckCircle2 size={64} />
            </div>
            <h1>The Journey Begins</h1>
            <p>
              Your order <strong>{orderData.orderId}</strong> is officially in
              motion.
            </p>
          </div>

          <div className="tracking-grid">
            <div className="status-log">
              <h2>Shipment Timeline</h2>
              <div className="timeline-wrapper">
                {orderData.timeline.map((item, i) => (
                  <div
                    key={i}
                    className={`timeline-node ${item.active ? "active" : ""}`}
                  >
                    <div className="node-marker">
                      <div className="marker-dot" />
                      {i < orderData.timeline.length - 1 && (
                        <div className="marker-line" />
                      )}
                    </div>
                    <div className="node-content">
                      <h3>{item.status}</h3>
                      <div className="node-meta">
                        <span>
                          <Calendar size={12} /> {item.date}
                        </span>
                        {item.time !== "Pending" && (
                          <span>
                            <Clock size={12} /> {item.time}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="shipment-details">
              <div className="detail-card">
                <h3>Delivery Statistics</h3>
                <div className="stat-line">
                  <Package size={18} />
                  <div>
                    <label>Package ID</label>
                    <span>{orderData.orderId}</span>
                  </div>
                </div>
                <div className="stat-line">
                  <Truck size={18} />
                  <div>
                    <label>Logistics Partner</label>
                    <span>Elite Express Fleet</span>
                  </div>
                </div>
                <div className="stat-line">
                  <Clock size={18} />
                  <div>
                    <label>Estimated Arrival</label>
                    <span>{orderData.estimatedDelivery}</span>
                  </div>
                </div>
              </div>

              <div className="help-box">
                <h4>Require Assistance?</h4>
                <p>Our concierge desk is available 24/7 for order inquiries.</p>
                <div className="help-links">
                  <a href="#">
                    <Phone size={14} /> Support Hot-line
                  </a>
                  <a href="#">
                    <ExternalLink size={14} /> Tracking Portal
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="tracking-footer">
            <Link to="/market/markethomepage" className="shop-more">
              Continue Hunting for Treasures
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export { OrderTrackingPage };
