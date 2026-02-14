import React from "react";
import { Routes, Route } from "react-router-dom";
import { MainLayout } from "./mainLayout";
import { Signup } from "../Sign_up/Signup";
import { Login } from "../Login/Login";
import { Frontpage } from "../Frontpage/Frontpage";
import { Needportion } from "../Needpage/Needportion";
import { Cleaning } from "../Servicesportion/Cleaning/Cleaning";
import { Serviceportion } from "../Servicesportion/Serviceportion/Serviceportion";
import { Fumigation } from "../Servicesportion/Fumigation/Fumigation";
import { Jobportion } from "../Servicesportion/Jobs/Jobportion";
import { Product } from "../Servicesportion/Products/Product";
import { Freelancerportion } from "../Freelancersreview/Freelancerportion";
import { Homepage } from "../../Pages/Home/Homepage";
import { Contactpage } from "../../Pages/Contactpage/ContactUs";
import { TermsCondition } from "../../Pages/TermsAndConditions/TermsCondition";

const HomeLayout = () => {
  return (
    <>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/freelancer" element={<Freelancerportion />} />
          <Route path="/home" element={<Homepage />} />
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
        </Route>
      </Routes>
    </>
  );
};

export  {HomeLayout};
