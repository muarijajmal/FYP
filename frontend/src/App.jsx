import React from "react";
import { Route, Routes } from "react-router-dom";

import { Jobform } from "./Components/Jobportion/Jobform/Jobform";
import { Navbar } from "./Components/Navbar/Navbar";

const App = () => {
  return (
    <>
      <Routes>
        {/* <Route path="/" element={<Navbar/>} /> */}
        <Route path="/" element={<Jobform />} />
      </Routes>
    </>
  );
};

export { App };
