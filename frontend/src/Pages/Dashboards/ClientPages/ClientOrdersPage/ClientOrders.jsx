import React from "react";
import { Package, Truck, CheckCircle, Clock, Eye, Star, MapPin, Calendar, ChevronRight } from "lucide-react";
import "./ClientOrders.css";

const ClientOrders = () => {
  const orders = [
    {
      id: "#MP-1234",
      product: "Handmade Ceramic Vase",
      seller: "Sarah's Pottery",
      date: "Feb 28, 2026",
      amount: "$45.00",
      status: "Delivered",
      tracking: "TRK123456789",
    },
    {
      id: "#MP-1235",
      product: "Organic Honey Set",
      seller: "Golden Bee Farm",
      date: "Feb 25, 2026",
      amount: "$28.00",
      status: "Shipped",
      tracking: "TRK987654321",
    },
    {
      id: "#MP-1236",
      product: "Watercolor Art Print",
      seller: "Art by Emily",
      date: "Feb 20, 2026",
      amount: "$35.00",
      status: "Processing",
      tracking: null,
    },
    {
      id: "#MP-1237",
      product: "Handwoven Basket",
      seller: "Craft Corner",
      date: "Feb 15, 2026",
      amount: "$52.00",
      status: "Delivered",
      tracking: "TRK456789123",
    },
  ];

  const stats = [
    {
      label: "Total Orders",
      value: orders.length.toString(),
      icon: Package,
      color: "blue",
    },
    { label: "In Transit", value: "1", icon: Truck, color: "orange" },
    { label: "Delivered", value: "2", icon: CheckCircle, color: "green" },
    { label: "Processing", value: "1", icon: Clock, color: "purple" },
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case "Delivered":
        return "delivered";
      case "Shipped":
        return "shipped";
      case "Processing":
        return "processing";
      default:
        return "default";
    }
  };

  // Placeholder functionality
  const handleViewDetails = (orderId) => {
    alert(`View details for order ${orderId}`);
  };

  const handleWriteReview = (product) => {
    alert(`Write review for "${product}"`);
  };

  const handleTrackOrder = (tracking) => {
    alert(`Track order with tracking number: ${tracking}`);
  };

  return (
    <>
      <main className="client_orders_main">
        {/* Header */}
        <header className="client_orders_header">
          <h1 className="client_orders_title">My Orders</h1>
          <p className="client_orders_subtitle">
            Track and manage your marketplace orders
          </p>
        </header>

        {/* Stats Grid */}
        <section className="client_orders_stats">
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

        {/* Orders List */}
        <section className="client_orders_list">
          <div className="client_card">
            <div className="client_card_header">
              <h2 className="client_card_title">Order History</h2>
              <span className="client_order_count">{orders.length} orders</span>
            </div>
            <div className="client_card_body">
              {orders.length === 0 ? (
                <div className="client_empty_state">
                  <div className="client_empty_icon">
                    <Package size={64} />
                  </div>
                  <h3 className="client_empty_title">No Orders Yet</h3>
                  <p className="client_empty_text">
                    You haven't placed any orders yet. Start shopping to see
                    your orders here.
                  </p>
                  <button className="client_empty_btn">Start Shopping</button>
                </div>
              ) : (
                <div className="client_orders_grid">
                  {orders.map((order) => (
                    <article key={order.id} className="client_order_card">
                      <div className="client_order_content">
                        <div className="client_order_image_placeholder">
                          <Package
                            size={32}
                            className="client_placeholder_icon"
                          />
                        </div>
                        <div className="client_order_info">
                          <div className="client_order_header">
                            <div>
                              <p className="client_order_id">{order.id}</p>
                              <h3 className="client_order_product">
                                {order.product}
                              </h3>
                              <p className="client_order_seller">
                                Sold by {order.seller}
                              </p>
                            </div>
                            <div className="client_order_right">
                              <p className="client_order_amount">
                                {order.amount}
                              </p>
                              <span
                                className={`client_status_badge client_status_${getStatusColor(order.status)}`}
                              >
                                {order.status}
                              </span>
                            </div>
                          </div>

                          <div className="client_order_meta">
                            <div className="client_meta_item">
                              <Calendar size={14} />
                              <span>Order Date: {order.date}</span>
                            </div>
                            {order.tracking && (
                              <div className="client_meta_item">
                                <MapPin size={14} />
                                <span>Tracking: {order.tracking}</span>
                              </div>
                            )}
                          </div>

                          <div className="client_order_actions">
                            <button
                              onClick={() => handleViewDetails(order.id)}
                              className="client_btn_outline"
                            >
                              <Eye size={16} />
                              View Details
                            </button>
                            {order.status === "Delivered" && (
                              <button
                                onClick={() => handleWriteReview(order.product)}
                                className="client_btn_primary"
                              >
                                <Star size={16} />
                                Write Review
                              </button>
                            )}
                            {order.tracking && (
                              <button
                                onClick={() => handleTrackOrder(order.tracking)}
                                className="client_btn_secondary"
                              >
                                Track Order
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Delivery Information Section */}
        <section className="client_delivery_info">
          <div className="client_info_card">
            <div className="client_info_header">
              <Truck size={20} />
              <h3>Delivery Information</h3>
            </div>
            <div className="client_info_content">
              <div className="client_info_item">
                <span className="client_info_label">Standard Delivery:</span>
                <span className="client_info_value">3-5 business days</span>
              </div>
              <div className="client_info_item">
                <span className="client_info_label">Express Delivery:</span>
                <span className="client_info_value">
                  1-2 business days (+$10)
                </span>
              </div>
              <div className="client_info_item">
                <span className="client_info_label">Free Shipping:</span>
                <span className="client_info_value">On orders over $50</span>
              </div>
              <button className="client_info_btn">
                View Shipping Policy
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </section>
      </main>
    </>
  );
};

export { ClientOrders };
