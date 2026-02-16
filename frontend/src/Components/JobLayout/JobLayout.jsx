import React from "react";
import { Route, Routes } from "react-router-dom";
import { JobHome } from "../../Pages/JobPage/JobHome";
import { CandidateForm } from "../Jobportion/CandidateJobForm/CandidateForm";

const JobLayout = () => {
  return (
    <>
      <Routes>
        <Route element={<JobLayout />}>
          <Route index element={<JobHome />} />
          <Route path="/jobform" element={<CandidateForm/>} />

        </Route>
      </Routes>
    </>
  );
};

export { JobLayout };
