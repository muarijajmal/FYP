import React from "react";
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
  Home,
  Shield,
} from "lucide-react";
import "../../EmpolyeeDashboard/SideBarEmployee/EmpSideBar.css";
const SellerSidebar = ({ setActivePage, activePage }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    console.log("you are logout");
    alert("thanks for visiting");
    navigate("/");
  };

  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "profile", label: "Profile", icon: User },
    { id: "sellerchat", label: "Chat", icon: MessageCircle },
    { id: "rating", label: "Rating", icon: Star },
    { id: "product", label: "Product Managemant", icon: Briefcase },
    { id: "orders", label: "Orders", icon: Briefcase },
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
            <h2>Seller Panel</h2>
            <p onClick={() => navigate("/markethomepage")}>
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

export { SellerSidebar };
