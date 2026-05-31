import React from "react";
import "./AdminSidebar.css";
import { Link } from "react-router-dom";

const navItems = [
  { section: "Main" },
  { id: "overview", label: "Dashboard", icon: "⊞" },
  { id: "users", label: "User Management", icon: "👥" },
  { section: "Services" },
  { id: "services", label: "Services", icon: "🛠️" },
  { id: "maidhiring", label: "Maid Hiring", icon: "🏠" },
  { id: "jobs", label: "Job Management", icon: "💼" },
  { id: "marketplace", label: "Marketplace", icon: "🛒" },
  { section: "Talent" },
  { id: "cv", label: "CV Management", icon: "📄" },
  { id: "training", label: "Training", icon: "🎓" },
  { id: "candidates", label: "Candidate Hiring", icon: "🤝" },
  { section: "Content & Finance" },
  { id: "blog", label: "Blog", icon: "✏️" },
  { id: "notifications", label: "Notifications", icon: "🔔" },
  { id: "messages", label: "Messages", icon: "💬" },
  { id: "payments", label: "Payments", icon: "💳" },
  { id: "commission", label: "Commission", icon: "💰" },
  { section: "System" },
  { id: "settings", label: "Settings", icon: "⚙️" },
];

const AdminSidebar = ({ open, setActivePage, activePage }) => {
  const handleNavigation = (pageId, e) => {
    e.preventDefault();
    setActivePage(pageId);
  };
  return (
    <>
      <aside className={`sidebar ${open ? "" : "collapsed"}`}>
        <div className="sidebar-brand">
          <span className="sidebar-logo">⚡</span>
          {open && <span className="sidebar-brand-name">AdminPro</span>}
        </div>

        <nav className="sidebar-nav">
          {navItems.map((item, i) => {
            if (item.section) {
              return open ? (
                <div key={i} className="sidebar-section-label">
                  {item.section}
                </div>
              ) : (
                <div key={i} className="sidebar-divider" />
              );
            }

            const isActive = activePage === item.id;
            return (
              <Link
                key={item.id}
                href={item.id}
                 onClick={(e) => handleNavigation(item.id, e)} 
                className={`sidebar-item ${isActive ? "active" : ""}`}
                title={!open ? item.label : ""}
              >
                <span className="sidebar-icon">{item.icon}</span>
                {open && <span className="sidebar-label">{item.label}</span>}
                {open && isActive && <span className="sidebar-active-dot" />}
              </Link>
            );
          })}
        </nav>

        <div className="sidebar-footer">
          <div className="sidebar-admin">
            <div
              className="avatar"
              style={{
                background: "var(--primary)",
                width: 32,
                height: 32,
                fontSize: 13,
              }}
            >
              A
            </div>
            {open && (
              <div className="sidebar-admin-info">
                <div className="sidebar-admin-name">Admin User</div>
                <div className="sidebar-admin-role">Super Admin</div>
              </div>
            )}
          </div>
        </div>
      </aside>
    </>
  );
};

export { AdminSidebar };
