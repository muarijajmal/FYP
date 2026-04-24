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
  Calendar,
  ShoppingBag,
  Heart,
  Bell,
  Menu,
  X,
} from "lucide-react";

const ClientSidebar = ({ setActivePage, activePage }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    console.log("you are logout");
    navigate("/");
  };

  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "clientprofile", label: "Profile", icon: User },
    { id: "chat", label: "Chat", icon: MessageCircle },
    { id: "clientOrders", label: "Order History", icon: ShoppingBag },
    { id: "clientbooking", label: "My Booking", icon: Calendar },
    { id: "savedproviders", label: "Saved Providers", icon: Heart },
    { id: "notification", label: "Notification", icon: Bell },
    { id: "changePassword", label: "Change Password", icon: Lock },
    { id: "clientSupport", label: "Support & Help", icon: HelpCircle },
  ];
  return (
    <>
      <aside className="employee-sidebar">
        <div className="sidebar-header">
          <div className="logo-icon">
            <Shield size={32} />
          </div>
          <div className="logo-text">
            <h2>Client Panel</h2>
            <p onClick={() => navigate("/")}>Home Pro</p>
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
