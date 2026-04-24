import React, { useState } from "react";
import "./EmpLayout.css";
import { ProfileEmp } from "../../../../Pages/EmpolyeePages/Profile/ProfileEmp";
import { Chat } from "../../../../Pages/EmpolyeePages/ChatPage/Chat";
import { EmployeeRating } from "../../../../Pages/EmpolyeePages/Rating/EmployeeRating";
import { JobList } from "../../../../Pages/EmpolyeePages/JobManagement/JobList";
import { EmployeeSupport } from "../../../../Pages/EmpolyeePages/SupportHelpPage/EmployeeSupport";
import { ChangePassword } from "../../../../Pages/EmpolyeePages/ChangePassword/ChangePassword";
import { DashboardEmp } from "../../../../Pages/EmpolyeePages/DashBoardPage/DashboardEmp";
import { EmpSideBar } from "../SideBarEmployee/EmpSideBar";
import { EmployeePayment } from "../../../../Pages/EmpolyeePages/Payment/EmployeePayment";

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
