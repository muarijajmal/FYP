import React from "react";

import { JobLayout } from "./Components/Layouts/JobLayout";
import { HomeLayout } from "./Components/Layouts/Home/HomeLayout";

const App = () => {
  return (
    <>
      <HomeLayout />
      <JobLayout />
    </>
  );
};

export { App };
