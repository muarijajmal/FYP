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
import { EmpSideBar } from "./Components/Jobportion/EmpolyeeDashboard/SideBarEmployee/EmpSideBar";
import { DashboardEmp } from "./Pages/EmpolyeePages/DashBoardPage/DashboardEmp";
import { Payment } from "./Pages/EmpolyeePages/Payment/Payment";
import { Login } from "./Components/Login/Login";
import { Signup } from "./Components/Sign_up/Signup";
import { ClientJobPosting } from "./Components/ClientJobPosting/ClientJobPosting";

const PracticeApp = () => {
  return (
    <>
      {/* <Navbar/> */}
      {/* <Contactpage/> */}
      {/* <Homepag/> */}

      <Routes>
        <Route path="/dashboard" element={<DashboardEmp />} />
        <Route path="/jobposting" element={<ClientJobPosting />} />
        {/* <Route path="/" element={<EmpSideBar />} /> */}
        <Route path="/payment" element={<Payment />} />
        <Route path="/emplayout" element={<EmpLayout />} />
        <Route path="/" element={<JobHome />} />
        <Route path="/candidateform" element={<CandidateForm />} />
        <Route path="/changepassword" element={<ChangePassword />} />
        <Route path="/profile" element={<ProfileEmp />} />
        <Route path="/chat" element={<Chat />} />
        <Route path="/support" element={<Support />} />
        <Route path="/rating" element={<Rating />} />
        <Route path="/joblist" element={<JobList />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>

      {/* <Footer/> */}
    </>
  );
};

export { PracticeApp };
