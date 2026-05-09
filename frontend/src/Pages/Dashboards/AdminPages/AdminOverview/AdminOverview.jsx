import React from "react";
import "./AdminOverview.css";
import { Link } from "react-router-dom";

const AdminOverview = () => {
  const stats = [
    {
      label: "Total Users",
      value: "14,230",
      change: "+12.5%",
      up: true,
      icon: "👥",
      color: "#4f6ef7",
      bg: "#e8ecff",
    },
    {
      label: "Active Services",
      value: "847",
      change: "+5.2%",
      up: true,
      icon: "🛠️",
      color: "#22c55e",
      bg: "#dcfce7",
    },
    {
      label: "Jobs Posted",
      value: "2,341",
      change: "+18.3%",
      up: true,
      icon: "💼",
      color: "#f59e0b",
      bg: "#fef3c7",
    },
    {
      label: "Total Revenue",
      value: "$98,430",
      change: "+22.1%",
      up: true,
      icon: "💰",
      color: "#8b5cf6",
      bg: "#ede9fe",
    },
    {
      label: "Maid Registrations",
      value: "1,092",
      change: "-2.3%",
      up: false,
      icon: "🏠",
      color: "#06b6d4",
      bg: "#cffafe",
    },
    {
      label: "Pending Payments",
      value: "156",
      change: "+8.7%",
      up: false,
      icon: "💳",
      color: "#ef4444",
      bg: "#fee2e2",
    },
    {
      label: "Blog Posts",
      value: "438",
      change: "+3.1%",
      up: true,
      icon: "✏️",
      color: "#f97316",
      bg: "#ffedd5",
    },
    {
      label: "Trainings",
      value: "89",
      change: "+15.6%",
      up: true,
      icon: "🎓",
      color: "#22c55e",
      bg: "#dcfce7",
    },
  ];

  const recentActivity = [
    {
      type: "user",
      text: "New user registered: Ahmed Ali",
      time: "2 min ago",
      icon: "👤",
      color: "#4f6ef7",
    },
    {
      type: "payment",
      text: "Payment received: PKR 5,500 from Job #1042",
      time: "8 min ago",
      icon: "💳",
      color: "#22c55e",
    },
    {
      type: "job",
      text: "New job posted: House Cook in Lahore",
      time: "15 min ago",
      icon: "💼",
      color: "#f59e0b",
    },
    {
      type: "maid",
      text: "Maid application submitted: Fatima Bibi",
      time: "32 min ago",
      icon: "🏠",
      color: "#06b6d4",
    },
    {
      type: "marketplace",
      text: "New marketplace item: Cleaning Kit",
      time: "1h ago",
      icon: "🛒",
      color: "#8b5cf6",
    },
    {
      type: "blog",
      text: "Blog published: 'Top 10 Hiring Tips'",
      time: "2h ago",
      icon: "✏️",
      color: "#f97316",
    },
    {
      type: "training",
      text: "Training module completed by 24 users",
      time: "3h ago",
      icon: "🎓",
      color: "#22c55e",
    },
    {
      type: "commission",
      text: "Commission disbursed: PKR 12,000",
      time: "5h ago",
      icon: "💰",
      color: "#ef4444",
    },
  ];

  const recentOrders = [
    {
      id: "#1042",
      service: "House Cleaning",
      client: "Sara Khan",
      amount: "PKR 3,500",
      status: "completed",
      date: "May 8",
    },
    {
      id: "#1041",
      service: "Cook Service",
      client: "Usman Tariq",
      amount: "PKR 8,000",
      status: "active",
      date: "May 8",
    },
    {
      id: "#1040",
      service: "Babysitter",
      client: "Nadia Iqbal",
      amount: "PKR 5,000",
      status: "pending",
      date: "May 7",
    },
    {
      id: "#1039",
      service: "Driver",
      client: "Bilal Chaudhry",
      amount: "PKR 6,500",
      status: "cancelled",
      date: "May 7",
    },
    {
      id: "#1038",
      service: "Gardener",
      client: "Hina Malik",
      amount: "PKR 2,000",
      status: "completed",
      date: "May 6",
    },
  ];

  const topServices = [
    { name: "House Cleaning", bookings: 342, revenue: "PKR 1.2M", pct: 78 },
    { name: "Cook Service", bookings: 280, revenue: "PKR 2.4M", pct: 63 },
    { name: "Babysitter", bookings: 195, revenue: "PKR 0.9M", pct: 44 },
    { name: "Driver", bookings: 150, revenue: "PKR 1.0M", pct: 34 },
    { name: "Gardener", bookings: 98, revenue: "PKR 0.3M", pct: 22 },
  ];

  const statusBadge = (s) => {
    const map = {
      completed: "success",
      active: "primary",
      pending: "warning",
      cancelled: "danger",
    };
    return `badge badge-${map[s] || "info"}`;
  };
  return (
    <>
      <div className="dashboard">
        <div className="page-header">
          <div>
            <div className="page-title">Dashboard Overview</div>
            <div className="page-subtitle">
              Welcome back, Admin. Here's what's happening today.
            </div>
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            <select className="select-filter">
              <option>Last 30 days</option>
              <option>Last 7 days</option>
              <option>This Month</option>
              <option>This Year</option>
            </select>
            <button className="btn btn-primary">Export Report</button>
          </div>
        </div>

        <div className="stats-grid">
          {stats.map((s, i) => (
            <div key={i} className="stat-card">
              <div
                className="stat-icon"
                style={{ background: s.bg, color: s.color }}
              >
                {s.icon}
              </div>
              <div className="stat-info">
                <div className="stat-value">{s.value}</div>
                <div className="stat-label">{s.label}</div>
                <div className={`stat-change ${s.up ? "up" : "down"}`}>
                  {s.up ? "▲" : "▼"} {s.change} vs last month
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="dashboard-grid">
          <div className="card dashboard-recent-orders">
            <div className="card-header">
              <span className="card-title">Recent Orders</span>
              <Link to="/adminservices" className="card-link">
                View all
              </Link>
            </div>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Service</th>
                  <th>Client</th>
                  <th>Amount</th>
                  <th>Status</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.map((o, i) => (
                  <tr key={i}>
                    <td>
                      <span
                        style={{ fontWeight: 600, color: "var(--primary)" }}
                      >
                        {o.id}
                      </span>
                    </td>
                    <td>{o.service}</td>
                    <td>{o.client}</td>
                    <td style={{ fontWeight: 600 }}>{o.amount}</td>
                    <td>
                      <span className={statusBadge(o.status)}>{o.status}</span>
                    </td>
                    <td>{o.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="card dashboard-activity">
            <div className="card-header">
              <span className="card-title">Recent Activity</span>
              <button className="btn btn-sm btn-secondary">Refresh</button>
            </div>
            <div className="activity-list">
              {recentActivity.map((a, i) => (
                <div key={i} className="activity-item">
                  <div
                    className="activity-icon"
                    style={{ background: a.color + "20", color: a.color }}
                  >
                    {a.icon}
                  </div>
                  <div className="activity-content">
                    <div className="activity-text">{a.text}</div>
                    <div className="activity-time">{a.time}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="card dashboard-top-services">
            <div className="card-header">
              <span className="card-title">Top Services</span>
              <Link to="/adminservices" className="card-link">
                Manage
              </Link>
            </div>
            <div className="top-services-list">
              {topServices.map((s, i) => (
                <div key={i} className="top-service-item">
                  <div className="top-service-info">
                    <span className="top-service-rank">#{i + 1}</span>
                    <span className="top-service-name">{s.name}</span>
                  </div>
                  <div className="top-service-stats">
                    <span className="top-service-bookings">
                      {s.bookings} bookings
                    </span>
                    <span className="top-service-revenue">{s.revenue}</span>
                  </div>
                  <div className="top-service-bar">
                    <div
                      className="top-service-fill"
                      style={{ width: `${s.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="card dashboard-quick-actions">
            <div className="card-header">
              <span className="card-title">Quick Actions</span>
            </div>
            <div className="quick-actions-grid">
              {[
                {
                  label: "Add Service",
                  icon: "🛠️",
                  to: "/adminservices",
                  color: "#4f6ef7",
                },
                {
                  label: "Post Job",
                  icon: "💼",
                  to: "/jobsetup",
                  color: "#f59e0b",
                },
                {
                  label: "Add Maid",
                  icon: "🏠",
                  to: "/maid-hiring",
                  color: "#06b6d4",
                },
                {
                  label: "New Blog",
                  icon: "✏️",
                  to: "/blogsetup",
                  color: "#f97316",
                },
                {
                  label: "Add Training",
                  icon: "🎓",
                  to: "/trainigsetup",
                  color: "#22c55e",
                },
                {
                  label: "View Payments",
                  icon: "💳",
                  to: "/payments",
                  color: "#8b5cf6",
                },
                {
                  label: "Manage Users",
                  icon: "👥",
                  to: "/users",
                  color: "#ef4444",
                },
                {
                  label: "Settings",
                  icon: "⚙️",
                  to: "/settings",
                  color: "#6b7280",
                },
              ].map((to, i) => (
                <Link
                  key={i}
                  to={to.to}
                  className="quick-action-btn"
                  style={{ "--qa-color": to.color }}
                >
                  <span className="quick-action-icon">{to.icon}</span>
                  <span className="quick-action-label">{to.label}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export { AdminOverview };
