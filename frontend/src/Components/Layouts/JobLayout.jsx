import React from "react";
import { Route, Routes } from "react-router-dom";
import { JobHome } from "../../Pages/JobPage/JobHome";
import { CandidateForm } from "../Jobportion/CandidateJobForm/CandidateForm";
import { DashboardEmp } from "../../Pages/Dashboards/EmployeePages/DashBoardPage/DashboardEmp";
import { ClientJobPosting } from "../Jobportion/ClientJobPosting/ClientJobPosting";
import { EmpLayout } from "../Dashboard_Components/EmpolyeeDashboard/EmployeeLayout/EmpLayout";
import { Error404 } from "../Error404/Error404";
import { JobDetail } from "../../Pages/JobPage/JobDetails/JobDetail";
import { Jobs } from "../../Pages/JobPage/JobCheck/JobCheck";
import { ClientSidebar } from "../Dashboard_Components/ClientDashboard/ClientSidebar";
import { ClientLayout } from "../Dashboard_Components/ClientDashboard/ClientLayout";
import { SellerLayout } from "../Dashboard_Components/SellerDashboard/SellerLayout";

const JobLayout = () => {
  return (
    <>
      <Routes>
        <Route path="/jobhome" element={<JobHome />} />
        <Route path="/jobCheck" element={<Jobs />} />
        <Route path="/jobposting" element={<ClientJobPosting />} />
        <Route path="/jobdetail" element={<JobDetail />} />
        <Route path="/candidateform" element={<CandidateForm />} />
        <Route path="/emplayout" element={<EmpLayout />} />
        <Route path="/clientlayout" element={<ClientLayout />} />
        <Route path="/sellerlayout" element={<SellerLayout />} />

        {/* <Route path="*" element={<Error404 />} /> */}
      </Routes>
    </>
  );
};

export { JobLayout };
