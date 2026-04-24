// DashboardEmp.jsx
import React from "react";
import {
  Clock,
  DollarSign,
  CheckCircle,
  Star,
  Calendar,
  TrendingUp,
  Bell,
  User,
  ThumbsUp,
  Clock as ClockIcon,
  Repeat,
  Briefcase,
  MapPin,
  Award,
} from "lucide-react";
import "./DashboardEmp.css";

const DashboardEmp = () => {
  const stats = [
    { label: "Hours Worked", value: "156", icon: Clock, color: "blue" },
    {
      label: "Total Earnings",
      value: "$3,900",
      icon: DollarSign,
      color: "green",
    },
    {
      label: "Completed Jobs",
      value: "45",
      icon: CheckCircle,
      color: "purple",
    },
    { label: "Rating", value: "4.9", icon: Star, color: "orange" },
  ];

  const upcomingJobs = [
    {
      id: 1,
      title: "Residential Cleaning",
      client: "Sarah Johnson",
      date: "March 2, 2026",
      time: "10:00 AM - 2:00 PM",
      location: "123 Oak Street, NY",
      payment: "$120",
    },
    {
      id: 2,
      title: "Office Cleaning",
      client: "Tech Corp",
      date: "March 3, 2026",
      time: "6:00 PM - 9:00 PM",
      location: "456 Business Plaza, NY",
      payment: "$150",
    },
    {
      id: 3,
      title: "Deep Cleaning",
      client: "Mike Chen",
      date: "March 5, 2026",
      time: "9:00 AM - 5:00 PM",
      location: "789 Maple Ave, NY",
      payment: "$250",
    },
  ];

  const performanceMetrics = [
    { label: "Customer Satisfaction", value: 98, color: "green" },
    { label: "On-Time Performance", value: 96, color: "blue" },
    { label: "Quality Score", value: 94, color: "purple" },
  ];

  const todaySchedule = [
    {
      time: "10:00 AM",
      service: "Residential Cleaning",
      client: "Sarah Johnson",
      location: "123 Oak Street, NY",
    },
    {
      time: "02:00 PM",
      service: "Office Cleaning",
      client: "Tech Corp",
      location: "456 Business Plaza, NY",
    },
  ];

  // Placeholder functionality
  const handleViewDetails = (jobTitle) => {
    alert(
      `Functionality: View details for "${jobTitle}" - This would show full job details.`,
    );
  };

  const handleStartJob = (service) => {
    alert(
      `Functionality: Start job for "${service}" - This would begin the job tracking.`,
    );
  };

  return (
    <main className="employee-dashboard">
      {/* Top Bar */}
      <header className="dashboard-topbar">
        <div className="welcome-section">
          <h2>
            Welcome, <span>Muarij Ajmal</span>
          </h2>
          <p>Here is your daily overview</p>
        </div>

        <div className="topbar-actions">
          <div className="notification-icon">
            <Bell size={22} />
          </div>
          <div className="profile-pic">
            <img src="/serviesphoto/male1.jpg" alt="profile" />
          </div>
        </div>
      </header>

      {/* Stats Cards */}
      <section className="stats-section">
        {stats.map((stat) => (
          <div key={stat.label} className="stat-card">
            <div className={`icon stat-icon-${stat.color}`}>
              <stat.icon size={24} />
            </div>
            <h3>{stat.label}</h3>
            <div className="stat-number">{stat.value}</div>
          </div>
        ))}
      </section>

      {/* Today's Schedule */}
      <section className="today-schedule">
        <h3>
          <Calendar size={18} /> Today's Schedule
        </h3>
        <div className="schedule-list">
          {todaySchedule.map((item, index) => (
            <div key={index} className="schedule-item">
              <div className="schedule-details">
                <div className="schedule-time">
                  <Clock size={14} />
                  <span>{item.time}</span>
                </div>
                <div className="schedule-service">
                  <Briefcase size={14} />
                  <span>{item.service}</span>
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
                onClick={() => handleStartJob(item.service)}
              >
                Start Job
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Two Column Layout */}
      <div className="two-columns">
        {/* Upcoming Services */}
        <section className="upcoming-services">
          <h3>
            <Briefcase size={18} /> Upcoming Services
          </h3>
          <ul className="service-list">
            {upcomingJobs.map((job) => (
              <li key={job.id}>
                <div className="service-info">
                  <span className="service-title">{job.title}</span>
                  <span className="service-date">{job.date}</span>
                </div>
                <div className="service-payment">{job.payment}</div>
              </li>
            ))}
          </ul>
          <button
            className="view-all-btn"
            onClick={() => alert("View all upcoming services")}
          >
            View All Services
          </button>
        </section>

        {/* Performance Summary */}
        <section className="performance-summary">
          <h3>
            <Award size={18} /> Performance Summary
          </h3>
          <div className="performance-stats">
            <div className="performance-item">
              <div className="performance-icon">
                <Star size={16} className="star-icon" />
              </div>
              <div className="performance-info">
                <span className="performance-label">Average Rating</span>
                <span className="performance-value">4.6 / 5.0</span>
              </div>
            </div>
            <div className="performance-item">
              <div className="performance-icon">
                <ThumbsUp size={16} className="thumbs-icon" />
              </div>
              <div className="performance-info">
                <span className="performance-label">On-Time Arrival</span>
                <span className="performance-value">90%</span>
              </div>
            </div>
            <div className="performance-item">
              <div className="performance-icon">
                <Repeat size={16} className="repeat-icon" />
              </div>
              <div className="performance-info">
                <span className="performance-label">Repeat Customers</span>
                <span className="performance-value">80%</span>
              </div>
            </div>
          </div>

          {/* Progress Metrics */}
          <div className="metrics-progress">
            {performanceMetrics.map((metric) => (
              <div key={metric.label} className="metric-progress-item">
                <div className="metric-progress-header">
                  <span className="metric-progress-label">{metric.label}</span>
                  <span className="metric-progress-value">{metric.value}%</span>
                </div>
                <div className="progress-bar-track">
                  <div
                    className={`progress-bar-fill progress-bar-fill-${metric.color}`}
                    style={{ width: `${metric.value}%` }}
                  ></div>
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
                <span className="monthly-number">12</span>
              </div>
              <div className="monthly-stat">
                <span className="monthly-label">Hours Worked</span>
                <span className="monthly-number">48</span>
              </div>
              <div className="monthly-stat">
                <span className="monthly-label">Earnings</span>
                <span className="monthly-number earnings">$1,200</span>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Recent Activity Section */}
      <section className="recent-activity">
        <h3>
          <ClockIcon size={18} /> Recent Activity
        </h3>
        <div className="activity-list">
          <div className="activity-item">
            <div className="activity-dot activity-dot-green"></div>
            <div className="activity-content">
              <p>
                <strong>Job completed</strong> - Residential Cleaning for Sarah
                Johnson
              </p>
              <time>2 hours ago</time>
            </div>
          </div>
          <div className="activity-item">
            <div className="activity-dot activity-dot-blue"></div>
            <div className="activity-content">
              <p>
                <strong>New job assigned</strong> - Office Cleaning at Tech Corp
              </p>
              <time>5 hours ago</time>
            </div>
          </div>
          <div className="activity-item">
            <div className="activity-dot activity-dot-purple"></div>
            <div className="activity-content">
              <p>
                <strong>Payment received</strong> - $250 for Deep Cleaning
              </p>
              <time>1 day ago</time>
            </div>
          </div>
          <div className="activity-item">
            <div className="activity-dot activity-dot-orange"></div>
            <div className="activity-content">
              <p>
                <strong>New review</strong> - 5 stars from Mike Chen
              </p>
              <time>2 days ago</time>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export { DashboardEmp };
