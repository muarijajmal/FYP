import React, { useState } from "react";
import { AdminSidebar } from "../AdminDashboard/AdminSidebar/AdminSidebar";
import { AdminHeader } from "../AdminDashboard/AdminHeader/AdminHeader";
import "./AdminLayout.css";

const AdminLayout = ({ setActivePage, activePage, children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <>
      <div className={`layout ${sidebarOpen ? "" : "sidebar-collapsed"}`}>
        <AdminSidebar
          open={sidebarOpen}
          setActivePage={setActivePage}
          activePage={activePage}
        />
        <div className="layout-main">
          <AdminHeader
            onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
            sidebarOpen={sidebarOpen}
            activePage={activePage}
          />
          <main className="layout-content">{children}</main>
        </div>
      </div>
    </>
  );
};

export { AdminLayout };
