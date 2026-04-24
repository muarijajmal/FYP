import React, { useState } from "react";
import {
  Calendar,
  Clock,
  MapPin,
  Star,
  Filter,
  Search,
  Phone,
  MessageCircle,
  X,
  RefreshCw,
} from "lucide-react";
import "./ClientBookings.css";

const ClientBookings = () => {
  const [activeTab, setActiveTab] = useState("active");
  const [selectedBooking, setSelectedBooking] = useState(null);

  const activeBookings = [
    {
      id: 1,
      service: "Residential Cleaning",
      provider: "Sparkle Clean Pro",
      date: "March 2, 2026",
      time: "10:00 AM - 2:00 PM",
      location: "123 Oak Street, Apt 4B, New York, NY",
      price: "$120",
      status: "Confirmed",
    },
    {
      id: 2,
      service: "Deep Cleaning",
      provider: "Fresh Start Cleaning",
      date: "March 5, 2026",
      time: "2:00 PM - 6:00 PM",
      location: "456 Maple Avenue, Los Angeles, CA",
      price: "$200",
      status: "Pending",
    },
    {
      id: 3,
      service: "Office Cleaning",
      provider: "Elite Clean Services",
      date: "March 8, 2026",
      time: "6:00 PM - 9:00 PM",
      location: "789 Business Plaza, Suite 200, Chicago, IL",
      price: "$150",
      status: "Confirmed",
    },
  ];

  const completedBookings = [
    {
      id: 1,
      service: "Residential Cleaning",
      provider: "Sparkle Clean Pro",
      date: "Feb 20, 2026",
      price: "$120",
      rating: 5,
    },
    {
      id: 2,
      service: "Move Out Cleaning",
      provider: "Pro Clean Solutions",
      date: "Feb 15, 2026",
      price: "$300",
      rating: 4,
    },
    {
      id: 3,
      service: "Deep Cleaning",
      provider: "Fresh Start Cleaning",
      date: "Feb 10, 2026",
      price: "$200",
      rating: 5,
    },
  ];

  // Placeholder functionality
  const handleViewDetails = (booking) => {
    alert(
      `View details for "${booking.service}" - This would show complete booking details.`,
    );
  };

  const handleReschedule = (booking) => {
    alert(`Reschedule "${booking.service}" - This would open reschedule form.`);
  };

  const handleCancel = (booking) => {
    alert(`Cancel "${booking.service}" - This would cancel the booking.`);
  };

  const handleBookAgain = (booking) => {
    alert(`Book "${booking.service}" again - This would create a new booking.`);
  };

  const handleViewReceipt = (booking) => {
    alert(
      `View receipt for "${booking.service}" - This would download/print receipt.`,
    );
  };

  const handleContactProvider = (provider) => {
    alert(`Contact ${provider} - This would open chat or call.`);
  };

  return (
    <>
      <main className="client_bookings_main">
        {/* Header */}
        <header className="client_bookings_header">
          <h1 className="client_bookings_title">My Bookings</h1>
          <p className="client_bookings_subtitle">
            View and manage your service bookings
          </p>
        </header>

        {/* Tabs */}
        <div className="client_bookings_tabs">
          <button
            onClick={() => setActiveTab("active")}
            className={`client_tab_button ${activeTab === "active" ? "active" : ""}`}
          >
            Active ({activeBookings.length})
          </button>
          <button
            onClick={() => setActiveTab("completed")}
            className={`client_tab_button ${activeTab === "completed" ? "active" : ""}`}
          >
            Completed ({completedBookings.length})
          </button>
        </div>

        {/* Active Bookings */}
        {activeTab === "active" && (
          <div className="client_bookings_list">
            {activeBookings.length === 0 ? (
              <div className="client_empty_state">
                <div className="client_empty_icon">
                  <Calendar size={64} />
                </div>
                <h3 className="client_empty_title">No Active Bookings</h3>
                <p className="client_empty_text">
                  You don't have any active bookings at the moment. Book a
                  service to get started.
                </p>
                <button className="client_empty_btn">Book a Service</button>
              </div>
            ) : (
              activeBookings.map((booking) => (
                <article key={booking.id} className="client_booking_card">
                  <div className="client_booking_header">
                    <div>
                      <div className="client_booking_title_row">
                        <h3 className="client_booking_title">
                          {booking.service}
                        </h3>
                        <span
                          className={`client_status_badge client_status_${booking.status.toLowerCase()}`}
                        >
                          {booking.status}
                        </span>
                      </div>
                      <p className="client_booking_provider">
                        {booking.provider}
                      </p>
                    </div>
                    <div className="client_booking_price">{booking.price}</div>
                  </div>

                  <div className="client_booking_details">
                    <div className="client_booking_detail">
                      <Calendar className="client_detail_icon" />
                      <div>
                        <p className="client_detail_label">Date</p>
                        <p className="client_detail_value">{booking.date}</p>
                      </div>
                    </div>
                    <div className="client_booking_detail">
                      <Clock className="client_detail_icon" />
                      <div>
                        <p className="client_detail_label">Time</p>
                        <p className="client_detail_value">{booking.time}</p>
                      </div>
                    </div>
                    <div className="client_booking_detail">
                      <MapPin className="client_detail_icon" />
                      <div>
                        <p className="client_detail_label">Location</p>
                        <p className="client_detail_value">
                          {booking.location}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="client_booking_actions">
                    <button
                      onClick={() => handleViewDetails(booking)}
                      className="client_btn_primary"
                    >
                      View Details
                    </button>
                    <button
                      onClick={() => handleReschedule(booking)}
                      className="client_btn_outline"
                    >
                      <RefreshCw size={16} />
                      Reschedule
                    </button>
                    <button
                      onClick={() => handleCancel(booking)}
                      className="client_btn_danger"
                    >
                      <X size={16} />
                      Cancel
                    </button>
                  </div>

                  <div className="client_booking_contact">
                    <button
                      onClick={() => handleContactProvider(booking.provider)}
                      className="client_contact_btn"
                    >
                      <Phone size={14} />
                      Contact Provider
                    </button>
                    <button
                      onClick={() => handleContactProvider(booking.provider)}
                      className="client_contact_btn"
                    >
                      <MessageCircle size={14} />
                      Send Message
                    </button>
                  </div>
                </article>
              ))
            )}
          </div>
        )}

        {/* Completed Bookings */}
        {activeTab === "completed" && (
          <div className="client_bookings_list">
            {completedBookings.length === 0 ? (
              <div className="client_empty_state">
                <div className="client_empty_icon">
                  <Calendar size={64} />
                </div>
                <h3 className="client_empty_title">No Completed Bookings</h3>
                <p className="client_empty_text">
                  You haven't completed any bookings yet.
                </p>
              </div>
            ) : (
              completedBookings.map((booking) => (
                <article
                  key={booking.id}
                  className="client_booking_card client_completed_card"
                >
                  <div className="client_booking_header">
                    <div>
                      <h3 className="client_booking_title">
                        {booking.service}
                      </h3>
                      <p className="client_booking_provider">
                        {booking.provider}
                      </p>
                    </div>
                    <div className="client_booking_rating">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`client_star ${i < booking.rating ? "filled" : "empty"}`}
                        />
                      ))}
                    </div>
                  </div>

                  <div className="client_booking_footer">
                    <div className="client_booking_meta">
                      <div className="client_booking_meta_item">
                        <Calendar className="client_meta_icon" />
                        <span>{booking.date}</span>
                      </div>
                      <div className="client_booking_meta_item client_booking_amount">
                        {booking.price}
                      </div>
                    </div>
                    <div className="client_completed_actions">
                      <button
                        onClick={() => handleBookAgain(booking)}
                        className="client_btn_primary_small"
                      >
                        Book Again
                      </button>
                      <button
                        onClick={() => handleViewReceipt(booking)}
                        className="client_btn_outline_small"
                      >
                        View Receipt
                      </button>
                    </div>
                  </div>
                </article>
              ))
            )}
          </div>
        )}
      </main>
    </>
  );
};

export { ClientBookings };
