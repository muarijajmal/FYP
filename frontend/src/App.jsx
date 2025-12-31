import React from "react";
import { Route, Routes } from "react-router-dom";

import { Jobform } from "./Components/Jobportion/Jobform/Jobform";
import { Navbar } from "./Components/Navbar/Navbar";
import { JobHome } from "./Pages/JobHome/JobHome";
import { JobHomeSlider } from "./Pages/JobHome/JobHomeSlider/JobHomeSlider";
import { JobNavbar } from "./Components/Jobportion/JobNavBar/JobNavbar";

const App = () => {
  return (
    <>
      <Routes>
        {/* <Route path="/" element={<JobNavbar/>} /> */}
        <Route path="/" element={<JobHome/>} />
        {/* <Route path="/" element={<JobHomeSlider/>} /> */}
      </Routes>
    </>
  );
};

export { App };
