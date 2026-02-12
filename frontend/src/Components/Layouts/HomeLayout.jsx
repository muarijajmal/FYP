import React from "react";
import { Routes , Route } from "react-router-dom";
import { MainLayout } from "./mainLayout";

import { JobNavbar } from "./Components/Jobportion/JobNavBar/JobNavbar";
import { Signup } from "./Components/Sign_up/Signup";
import { Login } from "./Components/Login/Login";
import { Frontpage } from "./Components/Frontpage/Frontpage";
import { Needportion } from "./Components/Needpage/Needportion";
import { Cleaning } from "./Components/Servicesportion/Cleaning/Cleaning";
import { Serviceportion } from "./Components/Servicesportion/Serviceportion/Serviceportion";
import { Fumigation } from "./Components/Servicesportion/Fumigation/Fumigation";
import { Jobportion } from "./Components/Servicesportion/Jobs/Jobportion";
import { Product } from "./Components/Servicesportion/Products/Product";


const HomeLayout = () => {
  return (
    <>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/freelancer" element={<Freelancerportion />} />
          <Route path="/trustby" element={<Trustby />} />
          <Route path="/" element={<Homepage />} />
          <Route path="/contact" element={<Contactpage />} />
          <Route path="/contactform" element={<ContactForm />} />
          <Route path="/contactportion" element={<Contact />} />
          <Route path="/product" element={<Product />} />
          <Route path="/jobportion" element={<Jobportion />} />
          <Route path="/fumigation-section" element={<Fumigation />} />
          <Route path="/cleaning" element={<Cleaning />} />
          <Route path="/servicesportion" element={<Serviceportion />} />
          <Route path="/needportion" element={<Needportion />} />
          <Route path="/frontpage" element={<Frontpage />} />
          <Route path="/jobnavbar" element={<JobNavbar />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login />} />
          <Route path="/jobform" element={<Jobform />} />
          <Route path="/terms" element={<TermsCondition />} />
        </Route>
      </Routes>
    </>
  );
};

export default HomeLayout;
