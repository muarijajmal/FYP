import React, { useState } from "react";
import { Bell, Calendar, ShoppingBag, Info, CheckCircle } from "lucide-react";
import "./ClientNotifications.css";

const ClientNotifications = () => {
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: "booking",
      title: "New Service Scheduled",
      time: "2 hours ago",
      desc: "Your cleaning service is confirmed for Oct 28.",
    },
    {
      id: 2,
      type: "order",
      title: "Order on the way",
      time: "5 hours ago",
      desc: "Order #MP-9844 has been shipped to your address.",
    },
    {
      id: 3,
      type: "info",
      title: "System Update",
      time: "1 day ago",
      desc: "EliteHome dashboard has new security features available.",
    },
  ]);

  const markAsRead = (id) => {
    setNotifications(notifications.filter((n) => n.id !== id));
  };

  const getIcon = (type) => {
    switch (type) {
      case "booking":
        return <Calendar size={18} />;
      case "order":
        return <ShoppingBag size={18} />;
      case "info":
        return <Info size={18} />;
      default:
        return <Bell size={18} />;
    }
  };

  return (
    <div className="notif-page">
      <div className="page-header">
        <h1>Notifications</h1>
        <p>Stay updated on your services, orders, and account safety.</p>
      </div>

      <div className="notif-list">
        {notifications.length === 0 ? (
          <div className="empty-notif">All clear! No new notifications.</div>
        ) : (
          notifications.map((notif) => (
            <div key={notif.id} className={`notif-item ${notif.type}`}>
              <div className="notif-icon-box">{getIcon(notif.type)}</div>
              <div className="notif-content">
                <div className="notif-header">
                  <h3>{notif.title}</h3>
                  <span className="notif-time">{notif.time}</span>
                </div>
                <p>{notif.desc}</p>
              </div>
              <button
                className="mark-read"
                onClick={() => markAsRead(notif.id)}
                title="Mark as read"
              >
                <CheckCircle size={18} />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export  {ClientNotifications};
