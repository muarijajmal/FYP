// EmpSideBar.jsx
import React, { useState } from "react";
import "./EmpSideBar.css";
import { useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  User,
  MessageCircle,
  Star,
  Briefcase,
  DollarSign,
  Lock,
  HelpCircle,
  LogOut,
  Shield,
  X,
  Bell,
  Menu,
} from "lucide-react";

const EmpSideBar = ({ setActivePage, activePage, children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const navigate = useNavigate();

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const handleMenuClick = (id) => {
    setActivePage(id);

    // mobile per sidebar close ho jaye
    if (window.innerWidth <= 1023) {
      setSidebarOpen(false);
    }
  };

  const handleLogout = () => {
    console.log("you are logout");
    navigate("/");
  };

  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "profile", label: "Profile", icon: User },
    { id: "chat", label: "Chat", icon: MessageCircle },
    { id: "rating", label: "Rating", icon: Star },
    { id: "joblist", label: "Job Management", icon: Briefcase },
    { id: "payment", label: "Payment", icon: DollarSign },
    { id: "changePassword", label: "Change Password", icon: Lock },
    { id: "support", label: "Support & Help", icon: HelpCircle },
  ];

  return (
    <>
      {/* OVERLAY */}
      <div
        className={`sidebar-overlay ${sidebarOpen ? "show" : ""}`}
        onClick={toggleSidebar}
      ></div>

      {/* SIDEBAR */}
      <aside className={`employee-sidebar ${sidebarOpen ? "open" : ""}`}>
        <div>
          {/* HEADER */}
          <div className="sidebar-header">
            <div className="logo-box">
              <Shield size={30} />
            </div>

            <div className="sidebar-title">
              <h2 onClick={() => navigate("/jobs/jobs")}>EliteHome</h2>
              <p>Employee Panel</p>
            </div>

            <button className="sidebar-close" onClick={toggleSidebar}>
              <X size={22} />
            </button>
          </div>

          {/* MENU */}
          <nav className="sidebar-menu">
            <span className="nav-label">MAIN MENU</span>

            <ul>
              {menuItems.map((item) => {
                const Icon = item.icon;

                return (
                  <li
                    key={item.id}
                    className={activePage === item.id ? "active" : ""}
                    onClick={() => handleMenuClick(item.id)}
                  >
                    <Icon size={18} />
                    <span>{item.label}</span>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>

        {/* FOOTER */}
        <div className="sidebar-footer">
          <button className="logout-btn" onClick={handleLogout}>
            <LogOut size={18} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* MAIN AREA */}
      <div className="dashboard-main">
        {/* TOPBAR */}
        <header className="dashboard-topbar">
          <div className="topbar-left">
            <button className="sidebar-trigger" onClick={toggleSidebar}>
              <Menu size={24} />
            </button>

            <div className="welcome-section">
              <h2>
                Welcome, <span>Muarij Ajmal</span>
              </h2>

              <p>Here is your daily overview</p>
            </div>
          </div>

          <div className="topbar-actions">
            <div className="notification-icon">
              <Bell size={20} />
            </div>

            <div className="profile-pic">
              <img src="/serviesphoto/male1.jpg" alt="profile" />
            </div>
          </div>
        </header>
        <main className="dashboard-content-viewport">{children}</main>
      </div>
    </>
  );
};

export { EmpSideBar };
