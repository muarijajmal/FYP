import React from "react";
import {
  Calendar,
  ShoppingBag,
  CheckCircle,
  Clock,
  Star,
  MapPin,
  Phone,
  MessageCircle,
} from "lucide-react";
import "./ClientDashboard.css";

const ClientDashboard = () => {
  const stats = [
    { label: "Active Bookings", value: "3", icon: Clock, color: "blue" },
    {
      label: "Completed Services",
      value: "12",
      icon: CheckCircle,
      color: "green",
    },
    { label: "Total Orders", value: "8", icon: ShoppingBag, color: "purple" },
    { label: "Upcoming", value: "2", icon: Calendar, color: "orange" },
  ];

  const activeBookings = [
    {
      id: 1,
      service: "Residential Cleaning",
      provider: "Sparkle Clean Pro",
      date: "March 2, 2026",
      time: "10:00 AM",
      status: "Confirmed",
    },
    {
      id: 2,
      service: "Deep Cleaning",
      provider: "Fresh Start Cleaning",
      date: "March 5, 2026",
      time: "2:00 PM",
      status: "Pending",
    },
  ];

  const recentOrders = [
    {
      id: "#MP-1234",
      product: "Handmade Ceramic Vase",
      seller: "Sarah's Pottery",
      date: "Feb 28, 2026",
      amount: "$45.00",
      status: "Delivered",
    },
    {
      id: "#MP-1235",
      product: "Organic Honey Set",
      seller: "Golden Bee Farm",
      date: "Feb 25, 2026",
      amount: "$28.00",
      status: "Shipped",
    },
  ];

  // Placeholder functionality
  const handleViewDetails = (service) => {
    alert(
      `View details for "${service}" - This would show complete booking details.`,
    );
  };

  const handleBrowseMarketplace = () => {
    alert(
      "Functionality: Browse Marketplace - This would navigate to marketplace page.",
    );
  };

  const handleBookService = () => {
    alert("Functionality: Book a Service - This would open booking form.");
  };
  return (
    <>
      <main className="client_main">
        {/* Header */}
        <header className="client_header">
          <h1 className="client_title">Client Dashboard</h1>
          <p className="client_subtitle">
            Welcome back! Manage your bookings and orders.
          </p>
        </header>

        {/* Stats Grid */}
        <section className="client_stats">
          <div className="client_stats_grid">
            {stats.map((stat) => (
              <div key={stat.label} className="client_stat_card">
                <div
                  className={`client_stat_icon client_stat_icon_${stat.color}`}
                >
                  <stat.icon className="client_stat_icon_svg" />
                </div>
                <h3 className="client_stat_value">{stat.value}</h3>
                <p className="client_stat_label">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Two Column Grid */}
        <div className="client_two_columns">
          {/* Active Bookings Section */}
          <section className="client_active_bookings">
            <div className="client_card">
              <div className="client_card_header">
                <h2 className="client_card_title">Active Bookings</h2>
              </div>
              <div className="client_card_body">
                {activeBookings.length === 0 ? (
                  <div className="client_empty_state">
                    <div className="client_empty_icon">
                      <Calendar size={48} />
                    </div>
                    <h3 className="client_empty_title">No Active Bookings</h3>
                    <p className="client_empty_text">
                      You don't have any active bookings at the moment.
                    </p>
                    <button
                      onClick={handleBookService}
                      className="client_empty_btn"
                    >
                      Book a Service
                    </button>
                  </div>
                ) : (
                  <div className="client_bookings_list">
                    {activeBookings.map((booking) => (
                      <article key={booking.id} className="client_booking_item">
                        <div className="client_booking_header">
                          <div>
                            <h3 className="client_booking_title">
                              {booking.service}
                            </h3>
                            <p className="client_booking_provider">
                              {booking.provider}
                            </p>
                          </div>
                          <span
                            className={`client_status_badge client_status_${booking.status.toLowerCase()}`}
                          >
                            {booking.status}
                          </span>
                        </div>
                        <div className="client_booking_details">
                          <div className="client_booking_detail">
                            <Calendar size={14} />
                            <span>{booking.date}</span>
                          </div>
                          <div className="client_booking_detail">
                            <Clock size={14} />
                            <span>{booking.time}</span>
                          </div>
                        </div>
                        <button
                          onClick={() => handleViewDetails(booking.service)}
                          className="client_btn_outline"
                        >
                          View Details
                        </button>
                      </article>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </section>

          {/* Recent Orders Section */}
          <section className="client_recent_orders">
            <div className="client_card">
              <div className="client_card_header">
                <h2 className="client_card_title">Recent Orders</h2>
              </div>
              <div className="client_card_body">
                {recentOrders.length === 0 ? (
                  <div className="client_empty_state">
                    <div className="client_empty_icon">
                      <ShoppingBag size={48} />
                    </div>
                    <h3 className="client_empty_title">No Orders Yet</h3>
                    <p className="client_empty_text">
                      You haven't placed any marketplace orders.
                    </p>
                    <button
                      onClick={handleBrowseMarketplace}
                      className="client_empty_btn"
                    >
                      Browse Marketplace
                    </button>
                  </div>
                ) : (
                  <div className="client_orders_list">
                    {recentOrders.map((order) => (
                      <article key={order.id} className="client_order_item">
                        <div className="client_order_header">
                          <div>
                            <p className="client_order_id">{order.id}</p>
                            <h3 className="client_order_product">
                              {order.product}
                            </h3>
                            <p className="client_order_seller">
                              {order.seller}
                            </p>
                          </div>
                          <span
                            className={`client_order_status client_order_status_${order.status.toLowerCase()}`}
                          >
                            {order.status}
                          </span>
                        </div>
                        <div className="client_order_footer">
                          <span className="client_order_date">
                            {order.date}
                          </span>
                          <span className="client_order_amount">
                            {order.amount}
                          </span>
                        </div>
                      </article>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </section>
        </div>

        {/* Recent Activity Section */}
        <section className="client_activity">
          <div className="client_card">
            <div className="client_card_header">
              <h2 className="client_card_title">Recent Activity</h2>
            </div>
            <div className="client_card_body">
              <div className="client_activity_list">
                <div className="client_activity_item">
                  <div className="client_activity_dot client_activity_dot_blue"></div>
                  <div className="client_activity_content">
                    <p>
                      <strong>Booking confirmed</strong> - Residential Cleaning
                      with Sparkle Clean Pro
                    </p>
                    <time className="client_activity_time">2 hours ago</time>
                  </div>
                </div>
                <div className="client_activity_item">
                  <div className="client_activity_dot client_activity_dot_green"></div>
                  <div className="client_activity_content">
                    <p>
                      <strong>Order delivered</strong> - Handmade Ceramic Vase
                    </p>
                    <time className="client_activity_time">1 day ago</time>
                  </div>
                </div>
                <div className="client_activity_item">
                  <div className="client_activity_dot client_activity_dot_purple"></div>
                  <div className="client_activity_content">
                    <p>
                      <strong>Payment processed</strong> - $28.00 for Organic
                      Honey Set
                    </p>
                    <time className="client_activity_time">3 days ago</time>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Services Section */}
        <section className="client_featured">
          <div className="client_card">
            <div className="client_card_header">
              <h2 className="client_card_title">Recommended Services</h2>
            </div>
            <div className="client_card_body">
              <div className="client_featured_grid">
                <div className="client_featured_item">
                  <div className="client_featured_icon">🧹</div>
                  <h4>Premium Cleaning</h4>
                  <p>Professional home cleaning service</p>
                  <div className="client_featured_rating">
                    <Star size={14} className="client_star_filled" />
                    <span>4.9 (245 reviews)</span>
                  </div>
                  <button className="client_btn_small">Book Now</button>
                </div>
                <div className="client_featured_item">
                  <div className="client_featured_icon">🔧</div>
                  <h4>Handyman Service</h4>
                  <p>Repairs & maintenance</p>
                  <div className="client_featured_rating">
                    <Star size={14} className="client_star_filled" />
                    <span>4.8 (189 reviews)</span>
                  </div>
                  <button className="client_btn_small">Book Now</button>
                </div>
                <div className="client_featured_item">
                  <div className="client_featured_icon">🌿</div>
                  <h4>Gardening</h4>
                  <p>Lawn & garden care</p>
                  <div className="client_featured_rating">
                    <Star size={14} className="client_star_filled" />
                    <span>4.7 (156 reviews)</span>
                  </div>
                  <button className="client_btn_small">Book Now</button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
};

export { ClientDashboard };
