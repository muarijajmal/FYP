import React, { useEffect, useState } from "react";
import { Calendar, MapPin, Clock, MoreVertical, Trash2 } from "lucide-react";
import "./ClientBookings.css";
import axios from "axios";
import { backend_Url } from "../../../../../Config";
import { useNavigate } from "react-router-dom";

const ClientBookings = ({ setActivePage }) => {
  const [bookings, setBookings] = useState([]);
  const [fetch, setFetch] = useState(false);

  const navigate = useNavigate();

  const getToken = () => localStorage.getItem("token");

  const handleCancel = async (id) => {
    const res = await axios.put(
      `${backend_Url}/api/cleaningbooking/cancel/${id}`,
      {
        headers: {
          "x-auth-token": getToken(),
        },
      },
    );
    if (confirm("Are you sure you want to cancel this booking?")) {
      setBookings(bookings.filter((b) => b._id !== id));
    }
  };

  const FetchBookings = async () => {
    setFetch(true);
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

      console.log(res.data);

      if (res.data.success) {
        setBookings(res.data.data);
      } else {
        setBookings([]);
      }
    } catch (error) {
      console.error("Error fetching bookings:", error);
    }
  };

  useEffect(() => {
    FetchBookings();
  }, []);

  return (
    <div className="bookings-page">
      <div className="page-header">
        <h1>Service Bookings</h1>
        <p>Manage your professional cleaning and maintenance appointments.</p>
      </div>

      <div className="bookings-grid">
        {bookings.length === 0 ? (
          <div className="empty-state">No active bookings found.</div>
        ) : (
          bookings.map((booking) => (
            <div key={booking._id} className="booking-card">
              <div className="card-top">
                <div
                  className={`status-dot ${booking.status.toLowerCase()}`}
                ></div>
                <span className="status-label">{booking.status}</span>
                <button
                  className="menu-btn"
                  onClick={() => handleCancel(booking._id)}
                >
                  <Trash2
                    size={18}
                    className="text-red-400 hover:text-red-500"
                  />
                </button>
              </div>

              <div className="card-content">
                <h3>{booking.service}</h3>
                <p className="provider-name">{booking.provider}</p>

                <div className="booking-meta">
                  <div className="meta-row">
                    <Calendar size={16} />
                    <span>{booking.date}</span>
                  </div>
                  <div className="meta-row">
                    <Clock size={16} />
                    <span>{booking.time}</span>
                  </div>
                  <div className="meta-row">
                    <MapPin size={16} />
                    <span>{booking.colony + ", " + booking.houseNumber}</span>
                  </div>
                </div>
              </div>

              <div className="card-footer">
                <button
                  className="btn-manage"
                  onClick={() => navigate("/services/cleaningpage")}
                >
                  More Booking
                </button>
                <button
                  className="btn-chat"
                  onClick={() => setActivePage("chat")}
                >
                  Talk to Company 
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export { ClientBookings };
