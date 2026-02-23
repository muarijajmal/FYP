import React from "react";
import { Routes, Route } from "react-router-dom";
import { MainLayout } from "./MainLayout";
import { Signup } from "../../Sub_Components/Sign_up/Signup";
import { Login } from "../../Sub_Components/Login/Login";
import { Frontpage } from "../../Home_Components/Frontpage/Frontpage";
import { Needportion } from "../../Home_Components/Needpage/Needportion";
import { Cleaning } from "../../Servicesportion/Cleaning/Cleaning";
import { Serviceportion } from "../../Servicesportion/Serviceportion/Serviceportion";
import { Fumigation } from "../../Servicesportion/Fumigation/Fumigation";
import { Jobportion } from "../../Servicesportion/Jobs/Jobportion";
import { Product } from "../../Servicesportion/Products/Product";
import { Freelancerportion } from "../../Home_Components/Freelancersreview/Freelancerportion";
import { Homepage } from "../../../Pages/Home/Homepage";
import { Contactpage } from "../../../Pages/Contactpage/ContactUs";
import { TermsCondition } from "../../../Pages/TermsAndConditions/TermsCondition";
import { About } from "../../../Pages/AboutPage/About";
import { Error404 } from "../../Error404/Error404";

const HomeLayout = () => {
  return (
    <>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/freelancer" element={<Freelancerportion />} />
          <Route path="/" element={<Homepage />} />
          <Route path="/contact" element={<Contactpage />} />
          <Route path="/product" element={<Product />} />
          <Route path="/jobportion" element={<Jobportion />} />
          <Route path="/fumigation-section" element={<Fumigation />} />
          <Route path="/cleaning" element={<Cleaning />} />
          <Route path="/servicesportion" element={<Serviceportion />} />
          <Route path="/needportion" element={<Needportion />} />
          <Route path="/frontpage" element={<Frontpage />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login />} />
          <Route path="/terms" element={<TermsCondition />} />
          <Route path="/about" element={<About />} />
        </Route>

        {/* <Route path="/*" element={<Error404 />} /> */}
      </Routes>
    </>
  );
};

export { HomeLayout };
