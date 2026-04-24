import React, { useState } from "react";
import "../../Dashboard_Components/EmpolyeeDashboard/EmployeeLayout/EmpLayout.css";
import { ClientSidebar } from "./ClientSidebar";
import { Chat } from "../../../Pages/Dashboards/EmployeePages/ChatPage/Chat";
import { ChangePassword } from "../../../Pages/Dashboards/EmployeePages/ChangePassword/ChangePassword";
import { ClientDashboard } from "../../../Pages/Dashboards/ClientPages/ClientDashboardPage/ClientDashboard";
import { ClientBookings } from "../../../Pages/Dashboards/ClientPages/ClientBookingPage/ClientBookings";
import { ClientOrders } from "../../../Pages/Dashboards/ClientPages/ClientOrdersPage/ClientOrders";
import { ClientSavedProviders } from "../../../Pages/Dashboards/ClientPages/ClientSavedProviders/ClientSavedProviders";
import { ClientNotifications } from "../../../Pages/Dashboards/ClientPages/ClientNotificationsPage/ClientNotifications";
import { ClientSupport } from "../../../Pages/Dashboards/ClientPages/ClientSupportPage/ClientSupport";
import { ClientProfile } from "../../../Pages/Dashboards/ClientPages/ClientProfilePage/ClientProfile";

const ClientLayout = () => {
  const [activePage, setActivePage] = useState("dashboard");

  const renderPage = () => {
    switch (activePage) {
      case "clientprofile":
        return <ClientProfile />;
      case "chat":
        return <Chat />;
      case "clientbooking":
        return <ClientBookings />;
      case "clientOrders":
        return <ClientOrders />;
      case "savedproviders":
        return <ClientSavedProviders />;
      case "notification":
        return <ClientNotifications />;
      case "clientSupport":
        return <ClientSupport />;
      case "changePassword":
        return <ChangePassword />;
      default:
        return <ClientDashboard />;
    }
  };

  console.log("hey");

  return (
    <>
      <div className="emplayout-container">
        <div className="emp-sidebar">
          <ClientSidebar setActivePage={setActivePage} activePage={activePage} />

          <h1>hello</h1>
        </div>
        <div className="emp-content">{renderPage()}</div>
      </div>
    </>
  );
};
export { ClientLayout };
