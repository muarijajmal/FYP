import React from "react";
import { Route, Routes } from "react-router-dom";
import { JobHome } from "../../Pages/JobPage/JobHome";
import { CandidateForm } from "../Jobportion/CandidateJobForm/CandidateForm";
import { DashboardEmp } from "../../Pages/EmpolyeePages/DashBoardPage/DashboardEmp";
import { ClientJobPosting } from "../Jobportion/ClientJobPosting/ClientJobPosting";
import { Payment } from "../../Pages/EmpolyeePages/Payment/Payment";
import { EmpLayout } from "../Jobportion/EmpolyeeDashboard/EmployeeLayout/EmpLayout";
import { ChangePassword } from "../../Pages/EmpolyeePages/ChangePassword/ChangePassword";
import { ProfileEmp } from "../../Pages/EmpolyeePages/Profile/ProfileEmp";
import { Chat } from "../../Pages/EmpolyeePages/ChatPage/Chat";
import { Support } from "../../Pages/EmpolyeePages/SupportHelpPage/Support";
import { Rating } from "../../Pages/EmpolyeePages/Rating/Rating";
import { JobList } from "../../Pages/EmpolyeePages/JobManagement/JobList";
import { Login } from "../Sub_Components/Login/Login";
import { Signup } from "../Sub_Components/Sign_up/Signup";
import { Error404 } from "../Error404/Error404";
import { EmpSideBar } from "../Jobportion/EmpolyeeDashboard/SideBarEmployee/EmpSideBar";
import { JobDetail } from "../../Pages/JobPage/JobDetails/JobDetail";

const JobLayout = () => {
  return (
    <>
      <Routes>
        <Route path="/dashboard" element={<DashboardEmp />} />
        <Route path="/jobposting" element={<ClientJobPosting />} />
        <Route path="/sidebar" element={<EmpSideBar />} />
        <Route path="/payment" element={<Payment />} />
        <Route path="/emplayout" element={<EmpLayout />} />
        <Route path="/jobhome" element={<JobHome />} />
        <Route path="/candidateform" element={<CandidateForm />} />
        <Route path="/changepassword" element={<ChangePassword />} />
        <Route path="/profile" element={<ProfileEmp />} />
        <Route path="/chat" element={<Chat />} />
        <Route path="/support" element={<Support />} />
        <Route path="/rating" element={<Rating />} />
        <Route path="/joblist" element={<JobList />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/detailpage" element={<JobDetail/>} />
        {/* <Route path="*" element={<Error404 />} /> */}
      </Routes>
    </>
  );
};

export { JobLayout };
