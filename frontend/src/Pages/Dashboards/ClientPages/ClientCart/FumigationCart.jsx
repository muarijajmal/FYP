import React, { useState, useEffect } from "react";
import {
  ShoppingCart,
  Trash2,
  Plus,
  Minus,
  ArrowRight,
  Calendar,
  MapPin,
  Clock,
} from "lucide-react";
import "./ClientCart.css";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { backend_Url } from "../../../../../Config";

const FumigationCart = ({ setActivePage }) => {
  const navigate = useNavigate();
  const [bookings, setBookings] = useState([]);
  const [error, setError] = useState(null);

  const getToken = () => localStorage.getItem("token");

  // Fetch booked fumigation services
  const fetchFumigationBookings = async () => {
    try {
      const token = getToken();
      if (!token) {
        setError("Please login first");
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
        setBookings(res.data.data || []);
      } else {
        setBookings([]);
      }
    } catch (error) {
      console.error("Error fetching fumigation bookings:", error);
      setError(error.response?.data?.message || "Failed to load bookings");
      setBookings([]);
    }
  };

  useEffect(() => {
    fetchFumigationBookings();
  }, []);

  // Update booking quantity/units
  const updateQuantity = (id, delta) => {
    setBookings(
      bookings.map((booking) => {
        if (booking._id === id) {
          const newQty = Math.max(1, (booking.quantity || 1) + delta);
          return { ...booking, quantity: newQty };
        }
        return booking;
      }),
    );
  };

  // Cancel/Remove booking
  const cancelBooking = async (id) => {
    if (
      window.confirm("Are you sure you want to cancel this fumigation booking?")
    ) {
      try {
        const token = getToken();
        const res = await axios.put(
          `${backend_Url}/api/fumigationbooking/cancel/${id}`,
          {},
          {
            headers: {
              "x-auth-token": token,
            },
          },
        );

        if (res.data.success) {
          setBookings(bookings.filter((booking) => booking._id !== id));
          alert("Booking cancelled successfully");
        } else {
          alert("Failed to cancel booking");
        }
      } catch (error) {
        console.error("Error cancelling booking:", error);
        alert("Error cancelling booking");
      }
    }
  };

  // Calculate total price
  const calculateTotal = () => {
    return bookings
      .reduce((acc, booking) => {
        const price = parseFloat(booking.price || booking.totalAmount || 0);
        const quantity = booking.quantity || 1;
        return acc + price * quantity;
      }, 0)
      .toFixed(2);
  };

  // Format date
  const formatDate = (dateString) => {
    if (!dateString) return "Date TBD";
    const date = new Date(dateString);
    return date.toLocaleDateString();
  };

  // Get status badge class
  const getStatusClass = (status) => {
    const s = status?.toLowerCase();
    if (s === "confirmed") return "status-confirmed";
    if (s === "completed") return "status-completed";
    if (s === "cancelled") return "status-cancelled";
    return "status-pending";
  };

  if (error) {
    return (
      <div className="cart-page">
        <div className="page-header">
          <h1>Fumigation Bookings</h1>
          <p>Manage your fumigation service bookings</p>
        </div>
        <div className="empty-cart">
          <div className="empty-icon">⚠️</div>
          <h2>Error</h2>
          <p>{error}</p>
          <button className="btn-browse" onClick={fetchFumigationBookings}>
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="page-header">
        <h1>Fumigation Bookings</h1>
        <p>Manage your scheduled fumigation services.</p>
      </div>

      <div className="cart-container">
        {bookings.length === 0 ? (
          <div className="empty-cart">
            <div className="empty-icon">
              <ShoppingCart size={48} />
            </div>
            <h2>No fumigation bookings</h2>
            <p>You haven't booked any fumigation services yet.</p>
            <button
              className="btn-browse"
              onClick={() => navigate("/services/fumigationpage")}
            >
              Book Fumigation Service
            </button>
          </div>
        ) : (
          <div className="cart-grid">
            <div className="cart-items-list">
              {bookings.map((booking) => (
                <div key={booking._id} className="cart-item-card">
                  <div className="item-visual">
                    <span className="emoji">🪳</span>
                  </div>
                  <div className="item-details">
                    <h3>{booking.service || "Fumigation Service"}</h3>
                    <p className="item-price-unit">
                      {booking.propertyType || "Residential"} •{" "}
                      {booking.areaSize || "Standard"} sq ft
                    </p>
                    <div className="booking-meta">
                      <span className="meta-item">
                        <Calendar size={12} /> {formatDate(booking.date)}
                      </span>
                      <span className="meta-item">
                        <Clock size={12} /> {booking.time || "Flexible"}
                      </span>
                      <span className="meta-item">
                        <MapPin size={12} />{" "}
                        {booking.location || booking.city || "To be confirmed"}
                      </span>
                    </div>
                    <span
                      className={`status-badge ${getStatusClass(booking.status)}`}
                    >
                      {booking.status || "Pending"}
                    </span>
                  </div>

                  <div className="quantity-controls">
                    <button
                      onClick={() => updateQuantity(booking._id, -1)}
                      disabled={booking.status === "Cancelled"}
                    >
                      <Minus size={16} />
                    </button>
                    <span>{booking.quantity || 1}</span>
                    <button
                      onClick={() => updateQuantity(booking._id, 1)}
                      disabled={booking.status === "Cancelled"}
                    >
                      <Plus size={16} />
                    </button>
                  </div>

                  <div className="item-total">
                    PKR{" "}
                    {(
                      (booking.price || booking.totalAmount || 0) *
                      (booking.quantity || 1)
                    ).toLocaleString()}
                  </div>

                  {booking.status !== "Cancelled" &&
                    booking.status !== "Completed" && (
                      <button
                        className="remove-btn"
                        onClick={() => cancelBooking(booking._id)}
                      >
                        <Trash2 size={18} />
                      </button>
                    )}
                </div>
              ))}
            </div>

            <div className="cart-summary">
              <h2>Booking Summary</h2>
              <div className="summary-row">
                <span>Total Bookings</span>
                <span>{bookings.length}</span>
              </div>
              <div className="summary-row">
                <span>Subtotal</span>
                <span>PKR {calculateTotal()}</span>
              </div>
              <div className="summary-row">
                <span>Service Charges</span>
                <span className="free">Included</span>
              </div>
              <hr />
              <div className="summary-row total">
                <span>Total Amount</span>
                <span>PKR {calculateTotal()}</span>
              </div>
              <button
                className="checkout-btn"
                onClick={() => navigate("/services/fumigationcheckout")}
              >
                Proceed to Payment
                <ArrowRight size={18} />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export { FumigationCart };
