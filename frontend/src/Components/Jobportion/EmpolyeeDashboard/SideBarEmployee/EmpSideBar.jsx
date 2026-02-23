import React from "react";
import "./EmpSideBar.css";
import { useNavigate } from "react-router-dom";

const EmpSideBar = ({setActivePage}) => {
  const navigate = useNavigate();

  const handleLagout = () => {
    console.log("you are logout");
    
    navigate("/");
  };
  return (
    <>
      <aside className="employee-sidebar">
        <div className="sidebar-header">
          <h2>Employee Panel</h2>
          <p onClick={()=>navigate("/jobhome")}>Household Helping Services</p>
        </div>

        <nav className="sidebar-menu">
          <ul>
            <li onClick={() => setActivePage("dashboard")}>Dashboard</li>
            <li onClick={() => setActivePage("profile")}>Profile</li>
            <li onClick={() => setActivePage("chat")}>Chat</li>
            <li onClick={() => setActivePage("rating")}>Rating</li>
            <li onClick={() => setActivePage("job")}>Job Management</li>
            <li onClick={() => setActivePage("payment")}>Payment</li>
            <li onClick={() => setActivePage("changePassword")}>
              Change Password
            </li>
            <li onClick={() => setActivePage("support")}>Support & Help</li>
          </ul>
        </nav>

        <div className="sidebar-footer">
          <button onClick={handleLagout} className="logout-btn">Logout</button>
        </div>
      </aside>
    </>
  );
};

export { EmpSideBar };
