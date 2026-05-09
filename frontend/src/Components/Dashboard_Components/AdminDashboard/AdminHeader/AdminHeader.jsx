import React, { useState } from "react";
// import { useLocation } from "react-router-dom";
import "./AdminHeader.css";

const pageLabels = {
  overview: "Dashboard",
  users: "User Management",
  services: "Services",
  maidhiring: "Maid Hiring",
  jobs: "Job Management",
  marketplace: "Marketplace",
  cv: "CV Management",
  training: "Training",
  candidates: "Candidate Hiring",
  blog: "Blog",
  notifications: "Notifications",
  payments: "Payments",
  commission: "Commission",
  settings: "Settings",
};

const AdminHeader = ({ onToggleSidebar, sidebarOpen, activePage }) => {
  const [showNotifDropdown, setShowNotifDropdown] = useState(false);
  const pageTitle = pageLabels[activePage] || "Admin Dashboard";
  return (
    <>
      <header className="header">
        <div className="header-left">
          <button
            className="header-toggle"
            onClick={onToggleSidebar}
            title="Toggle sidebar"
          >
            <span className={`hamburger ${sidebarOpen ? "open" : ""}`}>
              <span />
              <span />
              <span />
            </span>
          </button>
          <div className="breadcrumb">
            <span className="breadcrumb-root">Admin</span>
            <span className="breadcrumb-sep">/</span>
            <span className="breadcrumb-current">{pageTitle}</span>
          </div>
        </div>

        <div className="header-right">
          {/* TODO: Backend — fetch real unread notification count from /api/notifications/unread-count */}
          <button
            className="header-icon-btn notif-btn"
            onClick={() => setShowNotifDropdown(!showNotifDropdown)}
          >
            🔔
            <span className="notif-badge">5</span>
          </button>

          {showNotifDropdown && (
            <div className="notif-dropdown">
              <div className="notif-dropdown-header">
                <span>Notifications</span>
                <button className="btn btn-sm btn-primary">
                  Mark all read
                </button>
              </div>
              {/* TODO: Backend — replace with /api/notifications?limit=5 */}
              {[
                {
                  text: "New job application received",
                  time: "2m ago",
                  unread: true,
                },
                {
                  text: "Payment #1042 completed",
                  time: "15m ago",
                  unread: true,
                },
                { text: "New maid registration", time: "1h ago", unread: true },
                {
                  text: "Training module published",
                  time: "3h ago",
                  unread: false,
                },
                {
                  text: "New marketplace listing",
                  time: "5h ago",
                  unread: false,
                },
              ].map((n, i) => (
                <div
                  key={i}
                  className={`notif-item ${n.unread ? "unread" : ""}`}
                >
                  <div className="notif-text">{n.text}</div>
                  <div className="notif-time">{n.time}</div>
                </div>
              ))}
              <a href="/notifications" className="notif-see-all">
                View all notifications
              </a>
            </div>
          )}

          <div className="header-user">
            <div
              className="avatar"
              style={{ background: "var(--primary)", fontSize: 13 }}
            >
              A
            </div>
            <div className="header-user-info">
              <div className="header-user-name">Admin User</div>
              <div className="header-user-role">Super Admin</div>
            </div>
          </div>
        </div>
      </header>
    </>
  );
};

export { AdminHeader };
