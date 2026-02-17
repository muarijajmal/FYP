import React from "react";
import { Contactpage } from "./Pages/Contactpage/ContactUs";
import { Homepage } from "./Pages/Home/Homepage";
import { Navbar } from "./Components/Navbar/Navbar";
import { Footer } from "./Components/Footer/Footer";
import { JobHome } from "./Pages/JobPage/JobHome";
import { CandidateForm } from "./Components/Jobportion/CandidateJobForm/CandidateForm";
import { Route, Routes } from "react-router-dom";

const PracticeApp = () => {
  return (
    <>
      {/* <Navbar/> */}
      {/* <Contactpage/> */}
      {/* <Homepag/> */}

      <Routes>
        <Route path="/" element={<JobHome />} />
        <Route path="/candidateform" element={<CandidateForm />} />
      </Routes>

      {/* <Footer/> */}
    </>
  );
};

export { PracticeApp };
