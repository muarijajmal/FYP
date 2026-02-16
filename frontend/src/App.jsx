import React from "react";
import { Route, Routes } from "react-router-dom";
import { JobHome } from "./Pages/JobPage/JobHome";
import { Error404 } from "./Components/Error404/Error404";
import { JobLayout } from "./Components/JobLayout/JobLayout";
import { HomeLayout } from "./Components/Layouts/HomeLayout";
import { About } from "./Pages/AboutPage/About";

const App = () => {
  return (
    <>
      <Routes>
        <Route path="/about" element={<About />} />
        <Route path="/jobhome" element={<JobHome />} />
        <Route path="/*" element={<Error404 />} />
      </Routes>
      <HomeLayout />
      <JobLayout />
    </>
  );
};

export { App };
