import React, { useEffect, useState } from "react";
import { Package, Truck, CheckCircle, Clock, Eye } from "lucide-react";
import "./ClientOrders.css";
import axios from "axios";
import { backend_Url } from "../../../../../Config";

const ClientOrders = () => {
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState("");
  const getToken = () => localStorage.getItem("token");

  const handleFetchOrders = async (data) => {
    try {
      const token = getToken();
      if (!token) {
        console.error("login first");
        return;
      }
      const res = await axios.get(`${backend_Url}/api/client/orders`, {
        headers: {
          "x-auth-token": token,
        },
      });
      setOrders(res.data.data);
      console.log(res.data);
      if (res.data.success) {
        setOrders(res.data.data || []);
      } else if (Array.isArray(res.data)) {
        setOrders(res.data);
      } else if (res.data.orders) {
        setOrders(res.data.orders);
      } else {
        setOrders([]);
      }
    } catch (error) {
      console.error("Error fetching orders:", error);
      setError(error.response?.data?.message || "Failed to load orders");
      setOrders([]);
    }
  };

  useEffect(() => {
    handleFetchOrders();
  }, []);

  if (error) {
    return (
      <div className="orders-page">
        <div className="page-header">
          <h1>{orders[1]?.fullName}'s Order </h1>
          <p>Track your marketplace purchases and delivery status.</p>
        </div>
        <div className="error-container">
          <p>{error}</p>
          <button onClick={handleFetchOrders}>Try Again</button>
        </div>
      </div>
    );
  }

  return (
    <div className="orders-page">
      <div className="page-header">
        <h1>{orders[1]?.fullName}'s Order </h1>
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
            {orders.map((order) => (
              <tr key={order._id}>
                <td className="order-id">{order.orderId}</td>
                <td>{order.createdAt?.split("T")[0]}</td>
                <td>{order.items[0].name} Items</td>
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
                  <button className="btn-view-details" onClick={() => alert(`your order ${order.orderId} is ${order.status}`)}>
                    <Eye size={16} /> View
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export { ClientOrders };
