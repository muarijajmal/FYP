import React, { useState } from "react";
import { Contactpage } from "./Pages/Contactpage/ContactUs";
import { Homepage } from "./Pages/Home/Homepage";
import { Navbar } from "./Components/Navbar/Navbar";
import { Footer } from "./Components/Footer/Footer";
import { JobHome } from "./Pages/JobPage/JobHome";
import { CandidateForm } from "./Components/Jobportion/CandidateJobForm/CandidateForm";
import { Route, Routes } from "react-router-dom";
import { ChangePassword } from "./Pages/EmpolyeePages/ChangePassword/ChangePassword";
import { ProfileEmp } from "./Pages/EmpolyeePages/Profile/ProfileEmp";
import { Chat } from "./Pages/EmpolyeePages/ChatPage/Chat";
import { Support } from "./Pages/EmpolyeePages/SupportHelpPage/Support";
import { Rating } from "./Pages/EmpolyeePages/Rating/Rating";
import { JobList } from "./Pages/EmpolyeePages/JobManagement/JobList";
import { EmpLayout } from "./Components/Jobportion/EmpolyeeDashboard/EmployeeLayout/EmpLayout";
import { EmpolyeeSideBar } from "./Components/Jobportion/EmpolyeeDashboard/EmployeeSideBar/EmpolyeeSideBar";

const PracticeApp = () => {
  return (
    <>

      <EmpolyeeSideBar/>




      {/* <Navbar/> */}
      {/* <Contactpage/> */}
      {/* <Homepag/> */}
      {/* <EmpLayout /> */}

      {/* <Routes>
        <Route path="/" element={<JobHome />} />
        <Route path="/employeedashboard" element={<EmpolyeeSideBar />} />
        <Route path="/candidateform" element={<CandidateForm />} />
        <Route path="/changepassword" element={<ChangePassword/>} />
        <Route path="/profile" element={<ProfileEmp/>} />
        <Route path="/chat" element={<Chat/>} />
        <Route path="/support" element={<Support/>} />
        <Route path="/rating" element={<Rating/>} />
        <Route path="/joblist" element={<JobList/>} />

      </Routes> */}

      {/* <Footer/> */}
    </>
  );
};

export { PracticeApp };
