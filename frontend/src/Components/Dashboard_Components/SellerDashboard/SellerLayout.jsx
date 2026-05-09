import React, { useState } from "react";
import "../EmpolyeeDashboard/EmployeeLayout/EmpLayout.css"
import { ChangePassword } from "../../../Pages/Dashboards/EmployeePages/ChangePassword/ChangePassword";
import { SellerSupport } from "../../../Pages/Dashboards/SellerPages/SellerSupport/SellerSupport";
import { SellerChat } from "../../../Pages/Dashboards/SellerPages/SellerChatPage/SellerChat";
import { SellerProfile } from "../../../Pages/Dashboards/SellerPages/SellerProfilePage/SellerProfile";
import { SellerRating } from "../../../Pages/Dashboards/SellerPages/SellerRatingPage/SellerRating";
import { SellerOrders } from "../../../Pages/Dashboards/SellerPages/SellerOrdersPage/SellerOrders";
import { SellerDashboard } from "../../../Pages/Dashboards/SellerPages/SellerDashboard/SellerDashboard";
import { SellerSidebar } from "./SellerSidebar/SellerSidebar";
import { SellerPayment } from "../../../Pages/Dashboards/SellerPages/SellerPaymentPage/SellerPayment";
import { SellerProducts } from "../../../Pages/Dashboards/SellerPages/SellerProductsPage/SellerProducts";
import { Chat } from "../../../Pages/Dashboards/EmployeePages/ChatPage/Chat";

const SellerLayout = () => {
  const [activePage, setActivePage] = useState("dashboard");

  const renderPage = () => {
    switch (activePage) {
      case "profile":
        return <SellerProfile />;
      case "sellerchat":
        return <Chat />;
      case "rating":
        return <SellerRating />;
      case "orders":
        return <SellerOrders />;
      case "payment":
        return <SellerPayment />;
      case "product":
        return < SellerProducts />;
      case "support":
        return < SellerSupport />;
      case "changePassword":
        return <ChangePassword />;
      default:
        return <SellerDashboard />;
    }
  };
  return (
    <>
      <div className="emplayout-container">
        <div className="emp-sidebar">
          <SellerSidebar setActivePage={setActivePage} />
        </div>
        <div className="emp-content">{renderPage()}</div>
      </div>
    </>
  );
};

export { SellerLayout };
