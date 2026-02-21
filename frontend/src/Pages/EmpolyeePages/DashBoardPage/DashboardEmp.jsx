import React from "react";
import "./DashboardEmp.css"

const DashboardEmp = () => {
  return (
    <>
      <main className="employee-dashboard">
        {/* Top Bar */}
        <header className="dashboard-topbar">
          <div className="welcome-section">
            <h2>
              Welcome, <span>Ali Raza</span>
            </h2>
            <p>Here is your daily overview</p>
          </div>

          <div className="topbar-actions">
            <div className="notification-icon">🔔</div>
            <div className="profile-pic">
              <img src="/serviesphoto/male1.jpg" alt="profile" />
            </div>
          </div>
        </header>

        {/* Stats Cards */}
        <section className="stats-section">
          <div className="stat-card">
            <h3>Completed Jobs</h3>
            <p className="stat-number">124</p>
          </div>

          <div className="stat-card">
            <h3>Pending Tasks</h3>
            <p className="stat-number">5</p>
          </div>

          <div className="stat-card">
            <h3>Attendance</h3>
            <p className="stat-number">95%</p>
          </div>

          <div className="stat-card">
            <h3>Balance</h3>
            <p className="stat-number">Rs. 25,000</p>
          </div>
        </section>

        {/* Today Schedule */}
        <section className="today-schedule">
          <h3>Today's Schedule</h3>

          <div className="schedule-details">
            <p>
              <strong>Date:</strong> 22 Feb 2026
            </p>
            <p>
              <strong>Time:</strong> 10:00 AM
            </p>
            <p>
              <strong>Service:</strong> Deep Cleaning
            </p>
            <p>
              <strong>Client Name:</strong> Mrs. Sana
            </p>
            <p>
              <strong>Location:</strong> DHA Lahore
            </p>
            <p>
              <strong>Offer:</strong> Rs. 3,000
            </p>
          </div>

          <button className="start-btn">Start Job</button>
        </section>

        {/* Upcoming Services */}
        <section className="upcoming-services">
          <h3>Upcoming Services</h3>

          <ul className="service-list">
            <li>
              <span>Kitchen Cleaning</span>
              <span>Johar Town</span>
              <span>24 Feb 2026</span>
            </li>
            <li>
              <span>Bathroom Cleaning</span>
              <span>Model Town</span>
              <span>26 Feb 2026</span>
            </li>
          </ul>
        </section>

        {/* Extra Section - Performance Summary */}
        <section className="performance-summary">
          <h3>Performance Summary</h3>
          <p>⭐ 4.6 Average Rating</p>
          <p>✔ 90% On-Time Arrival</p>
          <p>✔ 80% Repeat Customers</p>
        </section>
      </main>
    </>
  );
};

export { DashboardEmp };
