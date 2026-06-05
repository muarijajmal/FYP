import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, X, LogOut, Bell, Search, User, Shield } from "lucide-react";
import "./DashboardsLayout.css";

const DashboardsLayout = ({
  children,
  menuItems,
  userRole,
  userName,
  setActivePage,
  activePage,
}) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    console.log("you are logout");
    navigate("/");
  }

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  return (
    <div className="dashboard-wrapper">
      {/* MOBILE OVERLAY */}
      <div
        className={`sidebar-overlay ${sidebarOpen ? "show" : ""}`}
        onClick={toggleSidebar}
      ></div>

      {/* SIDEBAR */}
      <aside className={`dashboard-sidebar ${sidebarOpen ? "open" : ""}`}>
        <div className="sidebar-header">
          <div className="sidebar-logo">
            <div className="logo-icon">
              <Shield size={24} />
            </div>
            <div className="logo-text" onClick={() => navigate("/")}>
              <h2>EliteHome</h2>
              <p>User Dashboard</p>
            </div>
          </div>
          <button className="sidebar-close lg:hidden" onClick={toggleSidebar}>
            <X size={20} />
          </button>
        </div>

        <nav className="sidebar-nav">
          <div className="nav-group">
            <span className="nav-label">Menu</span>
            {menuItems.map((item) => (
              <button
                key={item.id}
                className={`nav-link ${activePage === item.id ? "active" : ""}`}
                onClick={() => {
                  setActivePage(item.id);
                  if (window.innerWidth < 1024) setSidebarOpen(false);
                }}
              >
                <item.icon size={20} />
                <span>{item.label}</span>
              </button>
            ))}
          </div>
        </nav>

        <div className="sidebar-footer">
          <button className="logout-btn" onClick={handleLogout}>
            <LogOut size={20} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <div className="dashboard-main-container">
        <header className="dashboard-top-nav">
          <div className="nav-left">
            <button
              className="sidebar-trigger lg:hidden"
              onClick={toggleSidebar}
            >
              <Menu size={24} />
            </button>
            <div className="nav-search">
              <Search size={18} />
              <input type="text" placeholder="Search anything..." />
            </div>
          </div>

          <div className="nav-right">
            <button className="nav-icon-btn">
              <Bell size={20} onClick={() => setActivePage("notifications")} />
              <span className="nav-badge"></span>
            </button>

            <div className="nav-user-profile">
              <div className="user-meta hidden sm:block">
                <p className="u-name">{userName || "User"}</p>
                <p className="u-role">{userRole || "User"}</p>
              </div>
              <div className="u-avatar">
                {userName ? userName.charAt(0) : "U"}
              </div>
            </div>
          </div>
        </header>

        <main className="dashboard-content-viewport">{children}</main>
      </div>
    </div>
  );
};

export { DashboardsLayout };
