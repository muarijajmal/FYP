import React, { useState } from "react";
import "../../EmpolyeeDashboard/EmployeeLayout/EmpLayout.css"
import { ClientSidebar } from "../ClientSidebar";
import { Chat } from "../../../../Pages/EmpolyeePages/ChatPage/Chat";
import { ChangePassword } from "../../../../Pages/EmpolyeePages/ChangePassword/ChangePassword";


const ClientLayout = () => {
  const [activePage, setActivePage] = useState("dashboard");

  const renderPage = () => {
    switch (activePage) {
      case "profile":
        return <ProfileEmp />;
      case "chat":
        return <Chat />;
      case "rating":
        return <EmployeeRating />;
      case "joblist":
        return <JobList />;
      case "payment":
        return <EmployeePayment />;
      case "support":
        return <EmployeeSupport />;
      case "changePassword":
        return <ChangePassword />;
      default:
        return <DashboardEmp />;
    }
    return (
      <>
        <div className="emplayout-container">
          <div className="emp-sidebar">
            <ClientSidebar  setActivePage={setActivePage} />
          </div>
          <div className="emp-content">{renderPage()}</div>
        </div>
      </>
    );
  };
};
export { ClientLayout };
