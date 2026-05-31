import React, { useState } from "react";
import { AdminOverview } from "../../../../Pages/Dashboards/AdminPages/AdminOverview/AdminOverview";
import { MaidHiringManagement } from "../../../../Pages/Dashboards/AdminPages/MaidHiringManagement";
import { JobManagementAdmin } from "../../../../Pages/Dashboards/AdminPages/JobManagementAdmin";
import { MarketplaceManagement } from "../../../../Pages/Dashboards/AdminPages/MarketplaceManagement";
import { CVManagement } from "../../../../Pages/Dashboards/AdminPages/CVManagement";
import { TrainingManagement } from "../../../../Pages/Dashboards/AdminPages/TrainingManagement";
import { BlogManagement } from "../../../../Pages/Dashboards/AdminPages/BlogManagement";
import { NotificationsAdmin } from "../../../../Pages/Dashboards/AdminPages/NotificationsAdmin";
import { Payments } from "../../../../Pages/Dashboards/AdminPages/Payments";
import { Commission } from "../../../../Pages/Dashboards/AdminPages/Commission";
import { CandidateHiring } from "../../../../Pages/Dashboards/AdminPages/CandidateHiring";
import { UserManagement } from "../../../../Pages/Dashboards/AdminPages/UserManagement";
import { AdminSettings } from "../../../../Pages/Dashboards/AdminPages/AdminSettings";
import { AdminLayout } from "../../AdminLayout/AdminLayout";
import { act } from "react";
import { AdminServices } from "../../../../Pages/Dashboards/AdminPages/AdminServices/AdminServices";
import { AdminChat } from "../../../../Pages/Dashboards/AdminPages/AdminChatPage/AdminChat";

const AdminDashboardSetup = () => {
  const [activePage, setActivePage] = useState("overview");

  const renderPage = () => {
    switch (activePage) {
      case "dashboard":
        return <AdminOverview />;
      case "maidhiring":
        return <MaidHiringManagement />;
      case "jobs":
        return <JobManagementAdmin />;
      case "marketplace":
        return <MarketplaceManagement />;
      case "cv":
        return <CVManagement />;
      case "training":
        return <TrainingManagement />;
      case "blog":
        return <BlogManagement />;
      case "notifications":
        return <NotificationsAdmin />;
      case "payments":
        return <Payments />;
      case "commission":
        return <Commission />;
      case "messages":
        return <AdminChat />;
      case "candidates":
        return <CandidateHiring />;
      case "users":
        return <UserManagement />;
      case "services":
        return <AdminServices />;
      case "settings":
        return <AdminSettings />;

      default:
        return <AdminOverview />;
    }
  };
  return (
    <>
      <AdminLayout activePage={activePage} setActivePage={setActivePage}>
        {renderPage()}
      </AdminLayout>
    </>
  );
};

export { AdminDashboardSetup };
