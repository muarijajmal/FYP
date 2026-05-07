import React from "react";
import { Package, Truck, CheckCircle, Clock, Eye } from "lucide-react";
import "./ClientOrders.css";

const ClientOrders = () => {
  const orders = [
    { id: "ORD-9921", date: "Oct 24, 2023", items: 3, total: "$124.00", status: "Delivered" },
    { id: "ORD-9844", date: "Oct 20, 2023", items: 1, total: "$45.00", status: "Shipped" },
    { id: "ORD-9762", date: "Oct 15, 2023", items: 2, total: "$89.50", status: "Processing" },
  ];

  return (
    <div className="orders-page">
      <div className="page-header">
        <h1>Order History</h1>
        <p>Track your marketplace purchases and delivery status.</p>
      </div>

      <div className="orders-table-container">
        <table className="orders-table">
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Date</th>
              <th>Items</th>
              <th>Total</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {orders.map(order => (
              <tr key={order.id}>
                <td className="order-id">{order.id}</td>
                <td>{order.date}</td>
                <td>{order.items} Items</td>
                <td className="order-total">{order.total}</td>
                <td>
                  <span className={`status-tag ${order.status.toLowerCase()}`}>
                    {order.status === "Delivered" && <CheckCircle size={14} />}
                    {order.status === "Shipped" && <Truck size={14} />}
                    {order.status === "Processing" && <Clock size={14} />}
                    {order.status}
                  </span>
                </td>
                <td>
                  <button className="btn-view-details"><Eye size={16} /> View</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export  {ClientOrders};
