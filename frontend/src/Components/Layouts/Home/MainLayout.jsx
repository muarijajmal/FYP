import React from "react";
import { Navbar } from "../../Home_Components/Navbar/Navbar";
import { Footer } from "../../Home_Components/Footer/Footer";
import { Outlet } from "react-router-dom";

const MainLayout = () => {
  return (
    <>
      <Navbar />
      <Outlet/>
      <Footer />
    </>
  );
};

export { MainLayout };
