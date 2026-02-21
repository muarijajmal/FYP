import React, { useState } from "react";
import "./EmpLayout.css";
import { ProfileEmp } from "../../../../Pages/EmpolyeePages/Profile/ProfileEmp";
import { Chat } from "../../../../Pages/EmpolyeePages/ChatPage/Chat";
import { Rating } from "../../../../Pages/EmpolyeePages/Rating/Rating";
import { JobList } from "../../../../Pages/EmpolyeePages/JobManagement/JobList";
import { Support } from "../../../../Pages/EmpolyeePages/SupportHelpPage/Support";
import { ChangePassword } from "../../../../Pages/EmpolyeePages/ChangePassword/ChangePassword";
import { DashboardEmp } from "../../../../Pages/EmpolyeePages/DashBoardPage/DashboardEmp";
import { EmpSideBar } from "../SideBarEmployee/EmpSideBar";
import { Payment } from "../../../../Pages/EmpolyeePages/Payment/Payment";

const EmpLayout = () => {
  const [activePage, setActivePage] = useState("dashboard");

  const renderPage = () => {
    switch (activePage) {
      case "profile":
        return <ProfileEmp />;
      case "chat":
        return <Chat />;
      case "rating":
        return <Rating />;
      case "job":
        return <JobList />;
      case "payment":
        return <Payment />;
      case "support":
        return <Support />;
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
