import React, { useState } from "react";
import "./EmpLayout.css";
import { ProfileEmp } from "../../../../Pages/Dashboards/EmployeePages/Profile/ProfileEmp";
import { Chat } from "../../../../Pages/Dashboards/EmployeePages/ChatPage/Chat";
import { EmployeeRating } from "../../../../Pages/Dashboards/EmployeePages/Rating/EmployeeRating";
import { EmployeeSupport } from "../../../../Pages/Dashboards/EmployeePages/SupportHelpPage/EmployeeSupport";
import { ChangePassword } from "../../../../Pages/Dashboards/EmployeePages/ChangePassword/ChangePassword";
import { DashboardEmp } from "../../../../Pages/Dashboards/EmployeePages/DashBoardPage/DashboardEmp";
import { EmployeePayment } from "../../../../Pages/Dashboards/EmployeePages/Payment/EmployeePayment";
import { JobList } from "../../../../Pages/Dashboards/EmployeePages/JobManagement/JobList";
import { EmpSideBar } from "../SideBarEmployee/EmpSideBar";

const EmpLayout = () => {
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
  };

  return (
    <>
      <div className="emplayout-container">
        <div className="emp-sidebar">
          <EmpSideBar setActivePage={setActivePage} />
        </div>
        <div className="emp-content">{renderPage()}</div>
      </div>
    </>
  );
};

export { EmpLayout };
