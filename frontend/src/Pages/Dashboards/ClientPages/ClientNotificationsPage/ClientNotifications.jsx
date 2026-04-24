import React, { useState } from "react";
import {
  Bell,
  Check,
  Trash2,
  Settings,
  Filter,
  Mail,
  BellRing,
  Tag,
  Clock,
  Calendar,
  Package,
  CreditCard,
  AlertCircle,
} from "lucide-react";
import "./ClientNotifications.css";

const ClientNotifications = () => {
  const [filter, setFilter] = useState("all");
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: "booking",
      title: "Booking Confirmed",
      message:
        "Your cleaning service booking for March 2, 2026 has been confirmed.",
      time: "2 hours ago",
      read: false,
    },
    {
      id: 2,
      type: "order",
      title: "Order Delivered",
      message:
        "Your order #MP-1234 (Handmade Ceramic Vase) has been delivered.",
      time: "1 day ago",
      read: false,
    },
    {
      id: 3,
      type: "payment",
      title: "Payment Processed",
      message:
        "Payment of $28.00 for order #MP-1235 has been processed successfully.",
      time: "3 days ago",
      read: true,
    },
    {
      id: 4,
      type: "reminder",
      title: "Upcoming Service",
      message:
        "Reminder: You have a deep cleaning service scheduled for tomorrow at 2:00 PM.",
      time: "3 days ago",
      read: true,
    },
    {
      id: 5,
      type: "promo",
      title: "Special Offer",
      message: "Get 20% off your next marketplace purchase! Use code SPRING20.",
      time: "5 days ago",
      read: true,
    },
  ]);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const getTypeIcon = (type) => {
    switch (type) {
      case "booking":
        return <Calendar size={20} />;
      case "order":
        return <Package size={20} />;
      case "payment":
        return <CreditCard size={20} />;
      case "reminder":
        return <Clock size={20} />;
      case "promo":
        return <Tag size={20} />;
      default:
        return <Bell size={20} />;
    }
  };

  const getTypeColor = (type) => {
    switch (type) {
      case "booking":
        return "brand";
      case "order":
        return "success";
      case "payment":
        return "info";
      case "reminder":
        return "warning";
      case "promo":
        return "purple";
      default:
        return "default";
    }
  };

  const handleMarkAsRead = (id) => {
    setNotifications(
      notifications.map((n) => (n.id === id ? { ...n, read: true } : n)),
    );
  };

  const handleMarkAllAsRead = () => {
    setNotifications(notifications.map((n) => ({ ...n, read: true })));
  };

  const handleDelete = (id) => {
    setNotifications(notifications.filter((n) => n.id !== id));
  };

  const filteredNotifications =
    filter === "all"
      ? notifications
      : filter === "unread"
        ? notifications.filter((n) => !n.read)
        : notifications.filter((n) => n.type === filter);
  return (
    <>
      <main className="client_notifications_main">
        <div className="client_notifications_container">
          {/* Header */}
          <header className="client_notifications_header">
            <h1 className="client_notifications_title">Notifications</h1>
            <p className="client_notifications_subtitle">
              Stay updated with your activities and alerts
            </p>
          </header>

          {/* Stats & Actions */}
          <section className="client_notifications_stats">
            <div className="client_stats_card">
              <div className="client_stats_content">
                <div className="client_stats_icon_wrapper">
                  <BellRing className="client_stats_icon" />
                </div>
                <div>
                  <h3 className="client_stats_value">{unreadCount}</h3>
                  <p className="client_stats_label">Unread Notifications</p>
                </div>
              </div>
              <button
                onClick={handleMarkAllAsRead}
                className="client_mark_all_btn"
              >
                <Check size={16} />
                Mark All as Read
              </button>
            </div>
          </section>

          {/* Filters */}
          <section className="client_notifications_filters">
            <div className="client_filters_wrapper">
              <div className="client_filter_icon">
                <Filter size={18} />
              </div>
              <div className="client_filter_buttons">
                <button
                  onClick={() => setFilter("all")}
                  className={`client_filter_btn ${filter === "all" ? "active" : ""}`}
                >
                  All
                </button>
                <button
                  onClick={() => setFilter("unread")}
                  className={`client_filter_btn ${filter === "unread" ? "active" : ""}`}
                >
                  Unread
                </button>
                <button
                  onClick={() => setFilter("booking")}
                  className={`client_filter_btn ${filter === "booking" ? "active" : ""}`}
                >
                  Bookings
                </button>
                <button
                  onClick={() => setFilter("order")}
                  className={`client_filter_btn ${filter === "order" ? "active" : ""}`}
                >
                  Orders
                </button>
                <button
                  onClick={() => setFilter("promo")}
                  className={`client_filter_btn ${filter === "promo" ? "active" : ""}`}
                >
                  Promotions
                </button>
              </div>
            </div>
          </section>

          {/* Notifications List */}
          <section className="client_notifications_list">
            <div className="client_list_card">
              {filteredNotifications.length === 0 ? (
                <div className="client_empty_state">
                  <div className="client_empty_icon_wrapper">
                    <Bell size={48} />
                  </div>
                  <h3 className="client_empty_title">No Notifications</h3>
                  <p className="client_empty_text">You're all caught up!</p>
                </div>
              ) : (
                <div className="client_notifications_items">
                  {filteredNotifications.map((notification) => {
                    const typeColor = getTypeColor(notification.type);
                    return (
                      <div
                        key={notification.id}
                        className={`client_notification_item ${!notification.read ? "unread" : ""}`}
                      >
                        <div
                          className={`client_notification_icon client_notification_icon_${typeColor}`}
                        >
                          {getTypeIcon(notification.type)}
                        </div>
                        <div className="client_notification_content">
                          <div className="client_notification_header">
                            <h3
                              className={`client_notification_title ${!notification.read ? "unread" : ""}`}
                            >
                              {notification.title}
                            </h3>
                            {!notification.read && (
                              <span className="client_unread_dot"></span>
                            )}
                          </div>
                          <p className="client_notification_message">
                            {notification.message}
                          </p>
                          <div className="client_notification_footer">
                            <span className="client_notification_time">
                              <Clock size={12} />
                              {notification.time}
                            </span>
                            {!notification.read && (
                              <button
                                onClick={() =>
                                  handleMarkAsRead(notification.id)
                                }
                                className="client_mark_read_btn"
                              >
                                Mark as read
                              </button>
                            )}
                          </div>
                        </div>
                        <button
                          onClick={() => handleDelete(notification.id)}
                          className="client_delete_btn"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </section>

          {/* Notification Preferences */}
          <section className="client_notification_preferences">
            <div className="client_preferences_card">
              <div className="client_preferences_header">
                <Settings size={20} />
                <h3>Notification Preferences</h3>
              </div>
              <div className="client_preferences_list">
                <label className="client_preference_item">
                  <span className="client_preference_label">
                    <Mail size={16} />
                    Email notifications
                  </span>
                  <input
                    type="checkbox"
                    defaultChecked
                    className="client_checkbox"
                  />
                </label>
                <label className="client_preference_item">
                  <span className="client_preference_label">
                    <Bell size={16} />
                    Push notifications
                  </span>
                  <input
                    type="checkbox"
                    defaultChecked
                    className="client_checkbox"
                  />
                </label>
                <label className="client_preference_item">
                  <span className="client_preference_label">
                    <Tag size={16} />
                    Promotional offers
                  </span>
                  <input
                    type="checkbox"
                    defaultChecked
                    className="client_checkbox"
                  />
                </label>
              </div>
            </div>
          </section>
        </div>
      </main>
    </>
  );
};

export { ClientNotifications };
