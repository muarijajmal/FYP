import React, { useState } from "react";
import { Calendar, MapPin, Clock, MoreVertical, Trash2 } from "lucide-react";
import "./ClientBookings.css";

const ClientBookings = ({ setActivePage }) => {
  const [bookings, setBookings] = useState([
    { 
      id: 1, 
      service: "Standard Cleaning", 
      provider: "Sparkle Pro Services",
      date: "Oct 28, 2023",
      time: "10:00 AM - 2:00 PM",
      location: "123 Elite St, NY",
      status: "Confirmed"
    },
    { 
      id: 2, 
      service: "Pest Control", 
      provider: "SafeHome Fumigation",
      date: "Nov 02, 2023",
      time: "9:00 AM - 11:00 AM",
      location: "123 Elite St, NY",
      status: "Pending"
    }
  ]);

  const handleCancel = (id) => {
    if (confirm("Are you sure you want to cancel this booking?")) {
      setBookings(bookings.filter(b => b.id !== id));
    }
  };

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
          bookings.map(booking => (
            <div key={booking.id} className="booking-card">
              <div className="card-top">
                <div className={`status-dot ${booking.status.toLowerCase()}`}></div>
                <span className="status-label">{booking.status}</span>
                <button className="menu-btn" onClick={() => handleCancel(booking.id)}>
                  <Trash2 size={18} className="text-red-400 hover:text-red-500" />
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
                    <span>{booking.location}</span>
                  </div>
                </div>
              </div>

              <div className="card-footer">
                <button className="btn-manage" onClick={() => alert("Redirecting to rescheduling...")}>Manage Booking</button>
                <button className="btn-chat" onClick={() => setActivePage("chat")}>Chat Provider</button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export  {ClientBookings};
