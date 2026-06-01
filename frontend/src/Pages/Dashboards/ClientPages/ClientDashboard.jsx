import React, { useState } from "react";
import {
  LayoutDashboard,
  User,
  MessageCircle,
  ShoppingBag,
  Calendar,
  Heart,
  Bell,
  Lock,
  HelpCircle,
  ShoppingCart,
} from "lucide-react";

// CLIENT PAGES
import { ClientOverview } from "./ClientOverview/ClientOverview.jsx";
import { ClientProfile } from "./ClientProfilePage/ClientProfile.jsx";
import { Chat } from "../EmployeePages/ChatPage/Chat.jsx";
import { ClientOrders } from "./ClientOrdersPage/ClientOrders.jsx";
import { FumigationCart } from "./ClientCart/FumigationCart.jsx";
import { DashboardsLayout } from "../../../Components/Dashboard_Components/DashboardsLayout/DashboardsLayout.jsx";
import { ClientBookings } from "./ClientBookingPage/ClientBookings.jsx";
import { ClientSavedProviders } from "./ClientSavedProviders/ClientSavedProviders.jsx";
import { ClientNotifications } from "./ClientNotificationsPage/ClientNotifications.jsx";
import { ChangePassword } from "../EmployeePages/ChangePassword/ChangePassword.jsx";
import { ClientSupport } from "./ClientSupportPage/ClientSupport.jsx";

const ClientDashboard = () => {
  const [activePage, setActivePage] = useState("overview");
  const [cart, setCart] = useState([]);

  const menuItems = [
    { id: "overview", label: "Dashboard", icon: LayoutDashboard },
    { id: "profile", label: "My Profile", icon: User },
    { id: "chat", label: "Messages", icon: MessageCircle },
    {
      id: "cart",
      label: "Fumigation Cart",
      icon: ShoppingCart,
      count: cart.length,
    },
    { id: "orders", label: "Order History", icon: ShoppingBag },
    { id: "bookings", label: "Service Bookings", icon: Calendar },
    { id: "saved", label: "Saved Providers", icon: Heart },
    { id: "notifications", label: "Notifications", icon: Bell },
    { id: "password", label: "Security", icon: Lock },
    { id: "support", label: "Help Center", icon: HelpCircle },
  ];

  const renderContent = () => {
    const props = { setActivePage, cart, setCart }; // Shared state
    switch (activePage) {
      case "overview":
        return <ClientOverview {...props} />;
      case "profile":
        return <ClientProfile />;
      case "chat":
        return <Chat />;
      case "cart":
        return <FumigationCart {...props} />;
      case "orders":
        return <ClientOrders />;
      case "bookings":
        return <ClientBookings {...props} />;
      case "saved":
        return <ClientSavedProviders {...props} />;
      case "notifications":
        return <ClientNotifications />;
      case "password":
        return <ChangePassword />;
      case "support":
        return <ClientSupport />;
      default:
        return <ClientOverview {...props} />;
    }
  };

  return (
    <DashboardsLayout
      menuItems={menuItems}
      userRole="Verified Client"
      userName="Muarij Ajmal"
      activePage={activePage}
      setActivePage={setActivePage}
    >
      {renderContent()}
    </DashboardsLayout>
  );
};

export { ClientDashboard };
