import React, { useState } from "react";
import { JobNavbar } from "../../JobNavBar/JobNavbar";
// import { EmpolyeeSideBar } from "../EmployeeSideBar/EmpolyeeSideBar";
import { ProfileEmp } from "../../../../Pages/EmpolyeePages/Profile/ProfileEmp";
import { Chat } from "../../../../Pages/EmpolyeePages/ChatPage/Chat";
import { Rating } from "../../../../Pages/EmpolyeePages/Rating/Rating";
import { JobList } from "../../../../Pages/EmpolyeePages/JobManagement/JobList";
import { Support } from "../../../../Pages/EmpolyeePages/SupportHelpPage/Support";
import { ChangePassword } from "../../../../Pages/EmpolyeePages/ChangePassword/ChangePassword";
import { DashboardEmp } from "../../../../Pages/EmpolyeePages/DashBoardPage/DashboardEmp";

const EmpLayout = () => {
  const [activePage, setActivePage] = useState("chat");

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
      // return <Payment />;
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
      <JobNavbar />
      <div className="emplayout-container">
        <div className="sidebar">
          {/* <EmpolyeeSideBar setActivePage={setActivePage} /> */}
        </div>
        <div className="emp-content">
          {renderPage()}
        
        </div>
      </div>
    </>
  );
};

export { EmpLayout };
