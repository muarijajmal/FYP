import React from "react";
import { Route, Routes } from "react-router-dom";
import { JobHome } from "../../Pages/JobPage/JobHome";
import { CandidateForm } from "../Jobportion/CandidateJobForm/CandidateForm";
import { DashboardEmp } from "../../Pages/Dashboards/EmployeePages/DashBoardPage/DashboardEmp";
import { ClientJobPosting } from "../Jobportion/ClientJobPosting/ClientJobPosting";
import { Error404 } from "../Error404/Error404";
import { JobDetail } from "../../Pages/JobPage/JobDetails/JobDetail";
import { Jobs } from "../../Pages/JobPage/JobCheck/JobCheck";
import { SellerLayout } from "../Dashboard_Components/SellerDashboard/SellerLayout";
import { JobCategories } from "../../Pages/JobPage/JobCategories/JobCategories";
import { JobCategoryListings } from "../../Pages/JobPage/JobCategoryListings/JobCategoryListings";
import { MainLayout } from "./Home/MainLayout";

const JobLayout = () => {
  return (
    <>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/jobs" element={<JobHome />} />
          <Route path="/jobs/check" element={<Jobs />} />
          <Route path="/jobs/post" element={<ClientJobPosting />} />
          <Route path="/jobs/:id" element={<JobDetail />} />
          <Route path="/jobs/apply/:id" element={<CandidateForm />} />
          <Route path="/jobcategories" element={<JobCategories />} />
          <Route path="/joblistings" element={<JobCategoryListings />} />
          <Route path="/dashboard/seller" element={<SellerLayout />} />
        </Route>

        {/* <Route path="*" element={<Error404 />} /> */}
      </Routes>
    </>
  );
};

export { JobLayout };
