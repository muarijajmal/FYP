import React from "react";
import "./EmpolyeeSideBar.css";
import { Link } from "react-router-dom";

const EmpolyeeSideBar = () => {
  const handleLogout = () => {
    // Remove user data (later when auth add karein)
    localStorage.removeItem("token");

    // Redirect to login
    navigate("/login");
  };
  return (
    <>
      <nav className="sidebar">
        <ul>
          <li>
            <Link to="/">Dashboard</Link>
          </li>
          <li>
            <Link to="/profile">Profile</Link>
          </li>
          <li>
            <Link to="/chat">Chat</Link>
          </li>
          <li>
            <Link to="/rating">Rating</Link>
          </li>
          <li>
            <Link to="/joblist">Job Management</Link>
          </li>
          <li>
            <Link to="/payment">Payment</Link>
          </li>
          <li>
            <Link to="/support">Support & Help</Link>
          </li>
          <li>
            <Link to="/change-password">Change Password</Link>
          </li>
          <li>
            <button onClick={handleLogout} className="logout-btn">Logout</button>
          </li>
        </ul>
      </nav>
    </>
  );
};

export { EmpolyeeSideBar };
