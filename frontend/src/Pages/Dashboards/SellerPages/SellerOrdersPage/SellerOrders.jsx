import React, { useState } from "react";
import {
  ShoppingCart,
  Package,
  Clock,
  MapPin,
  Eye,
  Filter,
  ChevronRight,
  TrendingUp,
  Truck,
  CheckCircle,
  AlertCircle,
} from "lucide-react";
import "./SellerOrders.css";

const SellerOrders = () => {
  const [statusFilter, setStatusFilter] = useState("All Status");
  const [selectedOrder, setSelectedOrder] = useState(null);

  const orders = [
    {
      id: "#ORD-1234",
      customer: "Sarah Johnson",
      product: "Handmade Ceramic Vase",
      quantity: 1,
      amount: "$45.00",
      status: "Delivered",
      date: "Feb 28, 2026",
      address: "123 Oak Street, NY",
    },
    {
      id: "#ORD-1235",
      customer: "Mike Chen",
      product: "Organic Honey Set",
      quantity: 2,
      amount: "$56.00",
      status: "Processing",
      date: "March 1, 2026",
      address: "456 Maple Ave, LA",
    },
    {
      id: "#ORD-1236",
      customer: "Emma Wilson",
      product: "Watercolor Art Print",
      quantity: 1,
      amount: "$35.00",
      status: "Shipped",
      date: "Feb 29, 2026",
      address: "789 Pine Rd, Chicago",
    },
    {
      id: "#ORD-1237",
      customer: "David Brown",
      product: "Natural Soap Collection",
      quantity: 3,
      amount: "$66.00",
      status: "Pending",
      date: "March 1, 2026",
      address: "321 Elm St, Houston",
    },
  ];

  const stats = [
    {
      label: "Total Orders",
      value: "248",
      icon: ShoppingCart,
      color: "purple",
    },
    { label: "Pending", value: "12", icon: Clock, color: "yellow" },
    { label: "Processing", value: "8", icon: Package, color: "blue" },
    { label: "Delivered", value: "228", icon: CheckCircle, color: "green" },
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case "Delivered":
        return "delivered";
      case "Shipped":
        return "shipped";
      case "Processing":
        return "processing";
      case "Pending":
        return "pending";
      default:
        return "default";
    }
  };

  // Filter orders based on status
  const filteredOrders =
    statusFilter === "All Status"
      ? orders
      : orders.filter((order) => order.status === statusFilter);

  // Placeholder functionality
  const handleViewOrder = (order) => {
    setSelectedOrder(order);
  };

  const handleUpdateStatus = (order, newStatus) => {
    alert(`Update order ${order.id} status to "${newStatus}"`);
  };

  const handlePrintInvoice = (order) => {
    alert(`Print invoice for order ${order.id}`);
  };

  const closeModal = () => {
    setSelectedOrder(null);
  };

  return (
    <>
      <div className="seller_orders">
        <main className="seller_orders_main">
          {/* Header */}
          <header className="seller_orders_header">
            <h1 className="seller_orders_title">Orders</h1>
            <p className="seller_orders_subtitle">
              Manage and track your orders
            </p>
          </header>

          {/* Stats Grid */}
          <section className="seller_orders_stats">
            <div className="seller_stats_grid">
              {stats.map((stat) => (
                <div key={stat.label} className="seller_stat_card">
                  <div
                    className={`seller_stat_icon seller_stat_icon_${stat.color}`}
                  >
                    <stat.icon className="seller_stat_icon_svg" />
                  </div>
                  <div>
                    <h3 className="seller_stat_value">{stat.value}</h3>
                    <p className="seller_stat_label">{stat.label}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Orders Table */}
          <section className="seller_orders_table_section">
            <div className="seller_table_card">
              <div className="seller_table_header">
                <h2 className="seller_table_title">All Orders</h2>
                <div className="seller_filter_wrapper">
                  <Filter size={16} className="seller_filter_icon" />
                  <select
                    className="seller_status_filter"
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                  >
                    <option>All Status</option>
                    <option>Pending</option>
                    <option>Processing</option>
                    <option>Shipped</option>
                    <option>Delivered</option>
                  </select>
                </div>
              </div>
              <div className="seller_table_scroll">
                <table className="seller_table">
                  <thead>
                    <tr>
                      <th>Order ID</th>
                      <th>Customer</th>
                      <th>Product</th>
                      <th>Quantity</th>
                      <th>Amount</th>
                      <th>Date</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredOrders.length === 0 ? (
                      <tr>
                        <td colSpan="8" className="seller_empty_cell">
                          <div className="seller_empty_state">
                            <Package size={48} className="seller_empty_icon" />
                            <h3>No Orders Found</h3>
                            <p>No orders match the selected filter</p>
                          </div>
                        </td>
                      </tr>
                    ) : (
                      filteredOrders.map((order) => (
                        <tr key={order.id}>
                          <td className="seller_order_id">{order.id}</td>
                          <td>
                            <div>
                              <p className="seller_customer_name">
                                {order.customer}
                              </p>
                              <div className="seller_customer_address">
                                <MapPin size={12} />
                                <span>{order.address}</span>
                              </div>
                            </div>
                          </td>
                          <td className="seller_product_name">
                            {order.product}
                          </td>
                          <td>{order.quantity}</td>
                          <td className="seller_order_amount">
                            {order.amount}
                          </td>
                          <td className="seller_order_date">{order.date}</td>
                          <td>
                            <span
                              className={`seller_status_badge seller_status_${getStatusColor(order.status)}`}
                            >
                              {order.status}
                            </span>
                          </td>
                          <td>
                            <button
                              onClick={() => handleViewOrder(order)}
                              className="seller_view_btn"
                              title="View Details"
                            >
                              <Eye size={16} />
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          {/* Recent Activity Section */}
          <section className="seller_recent_activity">
            <div className="seller_activity_card">
              <div className="seller_activity_header">
                <TrendingUp size={20} />
                <h3>Recent Activity</h3>
              </div>
              <div className="seller_activity_list">
                <div className="seller_activity_item">
                  <div className="seller_activity_dot seller_activity_dot_green"></div>
                  <div>
                    <p>
                      New order received from <strong>Mike Chen</strong>
                    </p>
                    <span>2 hours ago</span>
                  </div>
                </div>
                <div className="seller_activity_item">
                  <div className="seller_activity_dot seller_activity_dot_blue"></div>
                  <div>
                    <p>
                      Order <strong>#ORD-1234</strong> marked as delivered
                    </p>
                    <span>1 day ago</span>
                  </div>
                </div>
                <div className="seller_activity_item">
                  <div className="seller_activity_dot seller_activity_dot_orange"></div>
                  <div>
                    <p>
                      Payment received for order <strong>#ORD-1236</strong>
                    </p>
                    <span>3 days ago</span>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>

        {/* Order Details Modal */}
        {selectedOrder && (
          <div className="seller_modal_overlay" onClick={closeModal}>
            <div className="seller_modal" onClick={(e) => e.stopPropagation()}>
              <div className="seller_modal_header">
                <h2>Order Details</h2>
                <button onClick={closeModal} className="seller_modal_close">
                  ×
                </button>
              </div>
              <div className="seller_modal_body">
                <div className="seller_info_row">
                  <span className="seller_info_label">Order ID:</span>
                  <span className="seller_info_value">{selectedOrder.id}</span>
                </div>
                <div className="seller_info_row">
                  <span className="seller_info_label">Customer:</span>
                  <span className="seller_info_value">
                    {selectedOrder.customer}
                  </span>
                </div>
                <div className="seller_info_row">
                  <span className="seller_info_label">Product:</span>
                  <span className="seller_info_value">
                    {selectedOrder.product}
                  </span>
                </div>
                <div className="seller_info_row">
                  <span className="seller_info_label">Quantity:</span>
                  <span className="seller_info_value">
                    {selectedOrder.quantity}
                  </span>
                </div>
                <div className="seller_info_row">
                  <span className="seller_info_label">Amount:</span>
                  <span className="seller_info_value seller_order_amount">
                    {selectedOrder.amount}
                  </span>
                </div>
                <div className="seller_info_row">
                  <span className="seller_info_label">Date:</span>
                  <span className="seller_info_value">
                    {selectedOrder.date}
                  </span>
                </div>
                <div className="seller_info_row">
                  <span className="seller_info_label">Address:</span>
                  <span className="seller_info_value">
                    {selectedOrder.address}
                  </span>
                </div>
                <div className="seller_info_row">
                  <span className="seller_info_label">Status:</span>
                  <span
                    className={`seller_status_badge seller_status_${getStatusColor(selectedOrder.status)}`}
                  >
                    {selectedOrder.status}
                  </span>
                </div>
              </div>
              <div className="seller_modal_footer">
                <button
                  onClick={() => handleUpdateStatus(selectedOrder, "Shipped")}
                  className="seller_btn_secondary"
                >
                  <Truck size={16} />
                  Mark as Shipped
                </button>
                <button
                  onClick={() => handlePrintInvoice(selectedOrder)}
                  className="seller_btn_primary"
                >
                  Print Invoice
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export { SellerOrders };
