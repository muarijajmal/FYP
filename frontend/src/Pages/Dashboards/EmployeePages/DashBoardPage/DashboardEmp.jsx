import React, { useState, useEffect } from "react";
import {
  Clock,
  DollarSign,
  CheckCircle,
  Star,
  Calendar,
  Briefcase,
  MapPin,
  User,
  TrendingUp,
  Award,
  ThumbsUp,
  Repeat,
  Clock as ClockIcon,
  Bell,
} from "lucide-react";
import axios from "axios";
import { backend_Url } from "../../../../../Config";
import "./DashboardEmp.css";
import { useNavigate } from "react-router-dom";

const DashboardEmp = () => {
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const getToken = () => localStorage.getItem("token");

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      const token = getToken();
      if (!token) {
        setError("Please login first");
        setLoading(false);
        return;
      }

      const res = await axios.get(`${backend_Url}/api/employee/dashboard`, {
        headers: { "x-auth-token": token },
      });

      if (res.data.success) {
        setDashboardData(res.data.data);
      }
    } catch (error) {
      console.error("Dashboard fetch error:", error);
      if (error.response?.status === 404) {
        setError("Profile not found. Please create your profile first.");
      } else {
        setError("Failed to load dashboard data");
      }
    } finally {
      setLoading(false);
    }
  };

  // ===== LOADING STATE =====
  // if (loading) {
  //   return (
  //     <main className="employee-dashboard">
  //       <div className="loading-container">
  //         <h2>Loading dashboard...</h2>
  //       </div>
  //     </main>
  //   );
  // }

  // ===== ERROR STATE =====
  // if (error) {
  //   return (
  //     <main className="employee-dashboard">
  //       <div className="error-container">
  //         <h2>⚠️ {error}</h2>
  //         <button onClick={fetchDashboardData} className="retry-btn">
  //           Retry
  //         </button>
  //       </div>
  //     </main>
  //   );
  // }

  // ===== DESTRUCTURE REAL DATA =====
  const {
    profile,
    stats,
    todaySchedule,
    upcomingJobs,
    recentActivity,
    performanceMetrics,
  } = dashboardData || {};
  const {
    activeJobs = 0,
    completedJobs = 0,
    totalEarnings = 0,
    rating = 0,
    totalReviews = 0,
    hoursWorked = 0,
  } = stats || {};

  // ===== STATS CARDS (Real Data) =====
  const statsCards = [
    { label: "Hours Worked", value: hoursWorked, icon: Clock, color: "blue" },
    {
      label: "Total Earnings",
      value: `${totalEarnings}PKR`,
      icon: DollarSign,
      color: "green",
    },
    {
      label: "Completed Jobs",
      value: completedJobs,
      icon: CheckCircle,
      color: "purple",
    },
    { label: "Rating", value: rating.toFixed(1), icon: Star, color: "orange" },
  ];

  const navigate = useNavigate();

  return (
    <main className="employee-dashboard">
      {/* ===== WELCOME BAR ===== */}
      <section className="welcome-bar">
        <div className="welcome-info">
          <h2>Welcome back, {profile?.fullName || "Employee"}! 👋</h2>
          <p>
            {new Date().toLocaleDateString("en-US", {
              weekday: "long",
              month: "long",
              day: "numeric",
            })}
          </p>
        </div>
        <div className="welcome-status">
          <span className={`status-badge ${profile?.status || "available"}`}>
            {profile?.status === "available"
              ? "🟢 Available"
              : profile?.status === "busy"
                ? "🟡 Busy"
                : "🔴 Offline"}
          </span>
        </div>
      </section>

      {/* ===== STATS CARDS ===== */}
      <section className="stats-section">
        {statsCards.map((stat) => (
          <div key={stat.label} className="stat-card">
            <div className={`stat-icon stat-icon-${stat.color}`}>
              <stat.icon size={24} />
            </div>
            <div className="stat-info">
              <h3>{stat.label}</h3>
              <div className="stat-number">{stat.value}</div>
            </div>
          </div>
        ))}
      </section>

      {/* ===== TODAY'S SCHEDULE ===== */}
      <section className="today-schedule">
        <h3>
          <Calendar size={18} /> Today's Schedule
        </h3>
        {todaySchedule && todaySchedule.length > 0 ? (
          <div className="schedule-list">
            {todaySchedule.map((item, index) => (
              <div key={item._id || index} className="schedule-item">
                <div className="schedule-details">
                  <div className="schedule-time">
                    <Clock size={14} />
                    <span>{item.time}</span>
                  </div>
                  <div className="schedule-service">
                    <Briefcase size={14} />
                    <span>{item.title}</span>
                  </div>
                  <div className="schedule-client">
                    <User size={14} />
                    <span>{item.client}</span>
                  </div>
                  <div className="schedule-location">
                    <MapPin size={14} />
                    <span>{item.location}</span>
                  </div>
                </div>
                <button
                  className="start-btn"
                  onClick={() => alert(`Starting: ${item.title}`)}
                >
                  Start Job
                </button>
              </div>
            ))}
          </div>
        ) : (
          <p className="no-data-msg">No jobs scheduled for today</p>
        )}
      </section>

      {/* ===== TWO COLUMN LAYOUT ===== */}
      <div className="two-columns">
        {/* ===== UPCOMING SERVICES ===== */}
        <section className="upcoming-services">
          <h3>
            <Briefcase size={18} /> Upcoming Services
          </h3>
          {upcomingJobs && upcomingJobs.length > 0 ? (
            <ul className="service-list">
              {upcomingJobs.map((job) => (
                <li key={job._id}>
                  <div className="service-info">
                    <span className="service-title">{job.title}</span>
                    <span className="service-date">{job.date}</span>
                  </div>
                  <div className="service-payment">${job.payment}</div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="no-data-msg">No upcoming services</p>
          )}
          <button
            className="view-all-btn"
            onClick={() => navigate("/jobs/jobs")}
          >
            View All Services
          </button>
        </section>

        {/* ===== PERFORMANCE SUMMARY ===== */}
        <section className="performance-summary">
          <h3>
            <Award size={18} /> Performance Summary
          </h3>

          <div className="performance-stats">
            <div className="performance-item">
              <div className="performance-icon">
                <Star size={16} />
              </div>
              <div className="performance-info">
                <span className="performance-label">Average Rating</span>
                <span className="performance-value">
                  {rating.toFixed(1)} / 5.0
                </span>
              </div>
            </div>
            <div className="performance-item">
              <div className="performance-icon">
                <ThumbsUp size={16} />
              </div>
              <div className="performance-info">
                <span className="performance-label">Total Reviews</span>
                <span className="performance-value">{totalReviews}</span>
              </div>
            </div>
            <div className="performance-item">
              <div className="performance-icon">
                <Repeat size={16} />
              </div>
              <div className="performance-info">
                <span className="performance-label">Completed Jobs</span>
                <span className="performance-value">{completedJobs}</span>
              </div>
            </div>
          </div>

          {/* Progress Metrics */}
          <div className="metrics-progress">
            {performanceMetrics &&
              performanceMetrics.map((metric) => (
                <div key={metric.label} className="metric-progress-item">
                  <div className="metric-progress-header">
                    <span>{metric.label}</span>
                    <span>{metric.value}%</span>
                  </div>
                  <div className="progress-bar-track">
                    <div
                      className={`progress-bar-fill progress-bar-fill-${metric.color || "blue"}`}
                      style={{ width: `${metric.value}%` }}
                    />
                  </div>
                </div>
              ))}
          </div>

          {/* Monthly Stats */}
          <div className="monthly-stats">
            <div className="monthly-header">
              <TrendingUp size={16} />
              <span>This Month</span>
            </div>
            <div className="monthly-stats-grid">
              <div className="monthly-stat">
                <span className="monthly-label">Jobs Completed</span>
                <span className="monthly-number">{completedJobs}</span>
              </div>
              <div className="monthly-stat">
                <span className="monthly-label">Hours Worked</span>
                <span className="monthly-number">{hoursWorked}</span>
              </div>
              <div className="monthly-stat">
                <span className="monthly-label">Earnings</span>
                <span className="monthly-number earnings">
                  ${totalEarnings}
                </span>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* ===== RECENT ACTIVITY ===== */}
      <section className="recent-activity">
        <h3>
          <ClockIcon size={18} /> Recent Activity
        </h3>
        {recentActivity && recentActivity.length > 0 ? (
          <div className="activity-list">
            {recentActivity.map((activity, index) => (
              <div key={index} className="activity-item">
                <div
                  className={`activity-dot activity-dot-${activity.color || "green"}`}
                />
                <div className="activity-content">
                  <p>
                    <strong>{activity.title}</strong> - {activity.description}
                  </p>
                  <time>{activity.time}</time>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="no-data-msg">No recent activity</p>
        )}
      </section>
    </main>
  );
};

export { DashboardEmp };
