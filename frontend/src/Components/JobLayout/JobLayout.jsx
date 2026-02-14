import React from "react";
import { Route, Routes } from "react-router-dom";
import { JobHome } from "../../Pages/JobPage/JobHome";
import { Jobform } from "../Jobportion/Jobform/Jobform";

const JobLayout = () => {
  return (
    <>
      <Routes>
        <Route element={<JobLayout />}>
          <Route index element={<JobHome />} />
          <Route path="/jobform" element={<Jobform/>} />

        </Route>
      </Routes>
    </>
  );
};

export { JobLayout };
