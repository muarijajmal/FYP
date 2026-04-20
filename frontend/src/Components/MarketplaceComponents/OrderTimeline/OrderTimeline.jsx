import React from "react";
import {
  Check,
  Package,
  Truck,
  MapPin,
  CheckCircle2,
  Clock,
} from "lucide-react";
import "./OrderTimeline.css";

const OrderTimeline = ({ currentStatus, statusDates }) => {
  const statuses = [
    {
      key: "placed",
      label: "Order Placed",
      icon: Check,
      description: "Your order has been placed successfully",
    },
    {
      key: "confirmed",
      label: "Order Confirmed",
      icon: CheckCircle2,
      description: "Seller has confirmed your order",
    },
    {
      key: "packed",
      label: "Packed",
      icon: Package,
      description: "Your order has been packed",
    },
    {
      key: "shipped",
      label: "Shipped",
      icon: Truck,
      description: "Your order is on the way",
    },
    {
      key: "out-for-delivery",
      label: "Out for Delivery",
      icon: MapPin,
      description: "Order is out for delivery",
    },
    {
      key: "delivered",
      label: "Delivered",
      icon: CheckCircle2,
      description: "Order has been delivered",
    },
  ];

  const getCurrentStatusIndex = () => {
    const statusMap = {
      placed: 0,
      confirmed: 1,
      packed: 2,
      shipped: 3,
      "out-for-delivery": 4,
      delivered: 5,
    };
    return statusMap[currentStatus] || 0;
  };

  const currentIndex = getCurrentStatusIndex();
  return (
    <>
      <div className="order-timeline">
        <h3 className="order-timeline-title">Order Tracking</h3>

        <div className="timeline-container">
          {statuses.map((status, index) => {
            const Icon = status.icon;
            const isCompleted = index <= currentIndex;
            const isCurrent = index === currentIndex;
            const statusKey = status.key.replace("-", "");
            const date = statusDates[statusKey];

            return (
              <div key={status.key} className="timeline-item">
                {/* Vertical Line */}
                {index < statuses.length - 1 && (
                  <div
                    className={`timeline-line ${isCompleted ? "timeline-line-completed" : "timeline-line-inactive"}`}
                  />
                )}

                {/* Icon Circle */}
                <div
                  className={`timeline-icon ${isCompleted ? "timeline-icon-completed" : "timeline-icon-inactive"}`}
                >
                  {isCompleted ? (
                    <Icon className="timeline-icon-svg" />
                  ) : (
                    <Clock className="timeline-icon-svg" />
                  )}
                </div>

                {/* Status Info */}
                <div className="timeline-content">
                  <div className="timeline-header">
                    <h4
                      className={`timeline-status ${isCompleted ? "timeline-status-completed" : "timeline-status-inactive"}`}
                    >
                      {status.label}
                    </h4>
                    {date && <span className="timeline-date">{date}</span>}
                  </div>
                  <p
                    className={`timeline-description ${isCompleted ? "timeline-description-completed" : "timeline-description-inactive"}`}
                  >
                    {status.description}
                  </p>

                  {isCurrent && (
                    <div className="current-status-badge">Current Status</div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Estimated Delivery */}
        {currentStatus !== "delivered" && (
          <div className="estimated-delivery">
            <div className="estimated-delivery-header">
              <Truck className="estimated-delivery-icon" />
              Estimated Delivery
            </div>
            <p className="estimated-delivery-text">
              Expected by March 10, 2026
            </p>
          </div>
        )}
      </div>
    </>
  );
};

export { OrderTimeline };
