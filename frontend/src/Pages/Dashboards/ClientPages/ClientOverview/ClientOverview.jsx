import React, { useEffect, useState } from "react";
import {
  TrendingUp,
  Calendar,
  ShoppingBag,
  Clock,
  CheckCircle,
  ArrowRight,
  Star,
  Sparkle,
  Bug,
} from "lucide-react";
import "./ClientOverview.css";
import axios from "axios";
import { backend_Url } from "../../../../../Config";

const ClientOverview = ({ setActivePage, cart = [] }) => {
  const [bookings, setBookings] = useState([]);
  const [fetchBookings, setFetchBookings] = useState(false);
  const [orders, setOrders] = useState([]);
  const [fumigation, setFumigation] = useState([]);
  const [providers, setProviders] = useState([]);
  const getToken = () => localStorage.getItem("token");

  const handleFetchBookings = async () => {
    setFetchBookings(true);
    try {
      const token = getToken();
      if (!token) {
        console.error("login first");
        return;
      }
      const res = await axios.get(
        `${backend_Url}/api/cleaningbooking/mybookings`,
        {
          headers: {
            "x-auth-token": token,
          },
        },
      );
      console.log("Fetched bookings:", res.data);
      if (res.data.success) {
        setBookings(res.data.data);
      } else {
        setBookings([]);
      }
    } catch (error) {
      console.error("Error fetching bookings:", error);
    }
  };
  const handleFetchOrders = async () => {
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

      console.log("Fetched orders:", res.data);
      if (res.data.success) {
        setOrders(res.data.data);
      } else {
        setOrders([]);
      }
    } catch (error) {
      console.error("Error fetching orders:", error);
    }
  };
  const handleFetchFumigation = async () => {
    try {
      const token = getToken();
      if (!token) {
        console.error("login first");
        return;
      }
      const res = await axios.get(
        `${backend_Url}/api/fumigationbooking/mybookings`,
        {
          headers: {
            "x-auth-token": token,
          },
        },
      );

      console.log("Fetched fumigation bookings:", res.data);
      if (res.data.success) {
        setFumigation(res.data.data);
      } else {
        setFumigation([]);
      }
    } catch (error) {
      console.error("Error fetching fumigation bookings:", error);
    }
  };

  const handleFetchProviders = async () => {
    try {
      const token = getToken();
      if (!token) {
        console.error("login first");
        return;
      }
      const res = await axios.get(`${backend_Url}/api/client/providers`, {
        headers: {
          "x-auth-token": token,
        },
      });

      console.log("Fetched providers:", res.data);
      if (res.data.success) {
        setProviders(res.data.data);
      } else {
        setProviders([]);
      }
    } catch (error) {
      console.error("Error fetching providers:", error);
    }
  };

  useEffect(() => {
    handleFetchBookings();
    handleFetchOrders();
    handleFetchFumigation();
    handleFetchProviders();
  }, []);
  const totalBooking = bookings.filter((b) => b.status === "pending").length;
  const totalOrders = orders.length;
  const totalFumigation = fumigation.length;
  const totalProviders = providers.length;

  const stats = [
    {
      label: "Active Services",
      value: totalBooking,
      icon: Clock,
      color: "blue",
      link: "bookings",
    },
    {
      label: "Marketplace Orders",
      value: totalOrders.toString(),
      icon: ShoppingBag,
      color: "green",
      link: "orders",
    },
    {
      label: "Fumigation Services",
      value: totalFumigation.toString(),
      icon: ShoppingBag,
      color: "purple",
      link: "fumigationcart",
    },
    {
      label: "Saved Providers",
      value: totalProviders.toString(),
      icon: Star,
      color: "orange",
      link: "saved",
    },
  ];

  return (
    <div className="overview-container">
      <div className="overview-header">
        <h1>Welcome Back, dear customer!</h1>
        <p>Here's what's happening with your services today.</p>
      </div>

      <div className="stats-grid">
        {stats.map((stat, i) => (
          <div
            key={i}
            className="stat-card"
            onClick={() => setActivePage(stat.link)}
            style={{ cursor: "pointer" }}
          >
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
            <button
              className="view-all"
              onClick={() => setActivePage("bookings")}
            >
              View All <ArrowRight size={16} />
            </button>
          </div>
          <div className="card-body">
            {bookings.length === 0 ? (
              <div className="empty-state">No active bookings found.</div>
            ) : (
              bookings.map((booking) => (
                <div
                  key={booking._id}
                  className="list-item"
                  onClick={() => setActivePage("bookings")}
                  style={{ cursor: "pointer" }}
                >
                  <div className="item-icon cleaning">
                    <Sparkle size={24} />
                  </div>
                  <div className="item-details">
                    <p className="item-name">{booking.service}</p>
                    <p className="item-meta">
                      {`By ${booking.providerName} • ${booking.date} at ${booking.time}`}
                    </p>
                  </div>
                  <span className="status-pill pending">{booking.status}</span>
                </div>
              ))
            )}
          </div>
        </div>

        {/* {Recent orders} */}
        <div className="content-card">
          <div className="card-header">
            <h2>Recent Orders</h2>
            <button
              className="view-all"
              onClick={() => setActivePage("orders")}
            >
              View All <ArrowRight size={16} />
            </button>
          </div>
          <div className="card-body">
            {orders.length === 0 ? (
              <div className="empty-state">No recent orders found.</div>
            ) : (
              orders.slice(0, 3).map((order) => (
                <div
                  key={order._id}
                  className="list-item"
                  onClick={() => setActivePage("orders")}
                  style={{ cursor: "pointer" }}
                >
                  <div className="item-icon shop">
                    <ShoppingBag size={24} />
                  </div>
                  <div className="item-details">
                    <p className="item-name">
                      {order.items?.map((item) => item.name)}
                    </p>
                    <p className="item-meta">{`Order #${order._id} • ${order.status}`}</p>
                  </div>
                  <span className="status-pill success">
                    <CheckCircle size={14} /> {order.status}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Fumigation Services */}
        <div className="content-card">
          <div className="card-header">
            <h2>Fumigation Services</h2>
            <button
              className="view-all"
              onClick={() => setActivePage("fumigationcart")}
            >
              View All <ArrowRight size={16} />
            </button>
          </div>
          <div className="card-body">
            {fumigation.length === 0 ? (
              <div className="empty-state">
                No recent fumigation services found.
              </div>
            ) : (
              fumigation.slice(0, 3).map((fumigationService) => (
                <div
                  key={fumigationService._id}
                  className="list-item"
                  onClick={() => setActivePage("fumigationcart")}
                  style={{ cursor: "pointer" }}
                >
                  <div className="item-icon shop">
                    <Bug size={24} />
                  </div>
                  <div className="item-details">
                    <p className="item-name">{fumigationService.serviceType}</p>
                    <p className="item-meta">{`Fumigation  • ${fumigationService.bookingStatus}`}</p>
                  </div>
                  <span className="status-pill success">
                    <CheckCircle size={14} /> {fumigationService.bookingStatus}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export { ClientOverview };
