import React from "react";
import { Route, Routes, useLocation } from "react-router-dom";

import { Jobform } from "./Components/Jobportion/Jobform/Jobform";
import { Navbar } from "./Components/Navbar/Navbar";
import { JobHome } from "./Pages/JobHome/JobHome";

import { Homepage } from "./Pages/Home/Homepage";
import { Contact } from "./Components/Contactportion/Contact";
import { Trustby } from "./Components/Trustbyportion/Trustby";
import { Freelancerportion } from "./Components/Freelancersreview/Freelancerportion";
import { ContactForm } from "./Components/Contactportion/ContactForm/ContactForm";
import { Contactpage } from "./Pages/Contactpage/Contactpage";
import { TermsCondition } from "./Pages/TermsAndConditions/TermsCondition";
import { Error404 } from "./Components/Error404/Error404";
import { Footer } from "./Components/Footer/Footer";
import { MainLayout } from "./Components/Layouts/mainLayout";
import JobLayout from "./Components/JobLayout/JobLayout";
import HomeLayout from "./Components/Layouts/HomeLayout";

const App = () => {
  return (
    <>
      <Routes>
        <Route path="/jobhome" element={<JobHome />} />
        <Route path="jobs" element={<Homepage />} />
        <Route path="/*" element={<Error404 />} />
      </Routes>
      <HomeLayout />
      <JobLayout />
    </>
  );
};

export { App };
