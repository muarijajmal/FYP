import React from "react";
import { Route, Routes } from "react-router-dom";

import { Jobform } from "./Components/Jobportion/Jobform/Jobform";
import { Navbar } from "./Components/Navbar/Navbar";
import { JobHome } from "./Pages/JobHome/JobHome";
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
import { Homepage } from "./Pages/Home/Homepage";
import { Contact } from "./Components/Contactportion/Contact";
import { Trustby } from "./Components/Trustbyportion/Trustby";
import { Freelancerportion } from "./Components/Freelancersreview/Freelancerportion";
import { ContactForm } from "./Components/Contactportion/ContactForm/ContactForm";
import { Contactpage } from "./Pages/Contactpage/Contactpage";
import { TermsCondition } from "./Pages/TermsAndConditions/TermsCondition";
import { Error404 } from "./Components/Error404/Error404";

const App = () => {
  return (
    <>
        {/* <Navbar /> */}
      <Routes>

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
        <Route path="/jobhome" element={<JobHome />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/jobform" element={<Jobform />} />
        <Route path="/terms" element={<TermsCondition/>}/>
        <Route path="/error404" element={<Error404/>}/>
      </Routes>
        {/* <Footer /> */}
    </>
  );
};

export { App };
