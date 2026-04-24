import React from "react";
import { useNavigate } from "react-router-dom";
import "../EmpolyeeDashboard/SideBarEmployee/EmpSideBar.css";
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
  Home,
  Shield,
} from "lucide-react";

const ClientSidebar = () => {
  const navigate = useNavigate();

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
      <aside className="employee-sidebar">
        <div className="sidebar-header">
          <div className="logo-icon">
            <Shield size={32} />
          </div>
          <div className="logo-text">
            <h2>Employee Panel</h2>
            <p onClick={() => navigate("/jobhome")}>
              Household Helping Services
            </p>
          </div>
        </div>

        <nav className="sidebar-menu">
          <ul>
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = activePage === item.id;
              return (
                <li
                  key={item.id}
                  onClick={() => setActivePage(item.id)}
                  className={isActive ? "active" : ""}
                >
                  <Icon size={18} />
                  <span>{item.label}</span>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="sidebar-footer">
          <button onClick={handleLogout} className="logout-btn">
            <LogOut size={18} />
            <span>Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
};

export { ClientSidebar };
