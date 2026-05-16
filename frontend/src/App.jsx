import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./Pages/Contexts/AuthContext";
import { ProtectedRoute } from "./Components/ProtectedRoute";

// Import your layouts/pages
import { HomeLayout } from "./Components/Layouts/Home/HomeLayout";
import { PagesLayout } from "./Components/Layouts/PagesLayout";
import { JobLayout } from "./Components/Layouts/JobLayout";
import { Services } from "./Components/Layouts/ServicesLayout";
import { MarketLayout } from "./Components/Layouts/MarketLayout";
import { DashboardLayout } from "./Components/Layouts/DashboardLayout";

// Import login and signup pages

import { Error404 } from "./Components/Error404/Error404";
import { Signup } from "./Components/Sub_Components/Sign_up/Signup";
import { Login } from "./Components/Sub_Components/Login/Login";

const App = () => {
  return (
    <AuthProvider>
      <Routes>
        {/* ===== PUBLIC ROUTES (No Protection) ===== */}
        <Route path="/*" element={<HomeLayout />} />
        <Route path="/pages/*" element={<PagesLayout />} />
        <Route path="/jobs/*" element={<JobLayout />} />
        <Route path="/services/*" element={<Services />} />
        <Route path="/market/*" element={<MarketLayout />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* ===== PROTECTED ROUTES (Auth Required) ===== */}
        <Route
          path="/dashboard/*"
          element={
            <ProtectedRoute>
              <DashboardLayout />
            </ProtectedRoute>
          }
        />

        {/* ===== 404 Not Found (Optional) ===== */}
        <Route path="*" element={<Error404 />} />
      </Routes>
    </AuthProvider>
  );
};

export { App };
