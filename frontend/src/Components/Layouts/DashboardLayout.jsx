import React from "react";
import { Route, Routes } from "react-router-dom";
import { EmpLayout } from "../Dashboard_Components/EmpolyeeDashboard/EmployeeLayout/EmpLayout";
import { SellerLayout } from "../Dashboard_Components/SellerDashboard/SellerLayout";
import { ClientDashboard } from "../../Pages/Dashboards/ClientPages/ClientDashboard";
import { AdminOverview } from "../../Pages/Dashboards/AdminPages/AdminOverview/AdminOverview";
import { AdminLayout } from "../Dashboard_Components/AdminLayout/AdminLayout";
import { AdminServices } from "../../Pages/Dashboards/AdminPages/AdminServices/AdminServices";
import { MaidHiringManagement } from "../../Pages/Dashboards/AdminPages/MaidHiringManagement";
import { JobManagementAdmin } from "../../Pages/Dashboards/AdminPages/JobManagementAdmin";
import { MarketplaceManagement } from "../../Pages/Dashboards/AdminPages/MarketplaceManagement";
import { CVManagement } from "../../Pages/Dashboards/AdminPages/CVManagement";
import { TrainingManagement } from "../../Pages/Dashboards/AdminPages/TrainingManagement";
import { BlogManagement } from "../../Pages/Dashboards/AdminPages/BlogManagement";
import { NotificationsAdmin } from "../../Pages/Dashboards/AdminPages/NotificationsAdmin";
import { Payments } from "../../Pages/Dashboards/AdminPages/Payments";
import { CandidateHiring } from "../../Pages/Dashboards/AdminPages/CandidateHiring";
import { UserManagement } from "../../Pages/Dashboards/AdminPages/UserManagement";
import { AdminSettings } from "../../Pages/Dashboards/AdminPages/AdminSettings";
import { AdminDashboardSetup } from "../Dashboard_Components/AdminDashboard/AdminDashboardSetup/AdminDashboardSetup";
import { SellerOrders } from "../../Pages/Dashboards/SellerPages/SellerOrdersPage/SellerOrders";
import { SellerProducts } from "../../Pages/Dashboards/SellerPages/SellerProductsPage/SellerProducts";
import { AdminChat } from "../../Pages/Dashboards/AdminPages/AdminChatPage/AdminChat";

const DashboardLayout = () => {
  return (
    <>
      <Routes>
        <Route path="/client" element={<ClientDashboard />} />

        <Route path="/employee" element={<EmpLayout />} />

        {/* seller pages */}
        <Route path="/seller" element={<SellerLayout />} />
        <Route path="/sellerOrders" element={<SellerOrders />} />
        <Route path="/sellerProducts" element={<SellerProducts />} />

        {/* admin pages */}
        <Route path="/admin" element={<AdminDashboardSetup />} />
        <Route path="/chat" element={<AdminChat />} />
        <Route path="/dashboard" element={<AdminOverview />} />
        <Route path="/maid-hiring" element={<MaidHiringManagement />} />
        <Route path="/jobsetup" element={<JobManagementAdmin />} />
        <Route path="/settings" element={<AdminSettings />} />
        <Route path="/users" element={<UserManagement />} />
        <Route path="/candidates" element={<CandidateHiring />} />
        <Route path="/payments" element={<Payments />} />
        <Route path="/notifications" element={<NotificationsAdmin />} />
        <Route path="/blogsetup" element={<BlogManagement />} />
        <Route path="/trainigsetup" element={<TrainingManagement />} />
        <Route path="/cvsetup" element={<CVManagement />} />
        <Route path="/marketplace" element={<MarketplaceManagement />} />
        <Route path="/adminservices" element={<AdminServices />} />
      </Routes>
    </>
  );
};

export { DashboardLayout };
