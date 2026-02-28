import React from "react";

import { JobLayout } from "./Components/Layouts/JobLayout";
import { HomeLayout } from "./Components/Layouts/Home/HomeLayout";
import { PagesLayout } from "./Components/Layouts/PagesLayout";

const App = () => {
  return (
    <>
      <PagesLayout/>
      <HomeLayout />
      <JobLayout />
    </>
  );
};

export { App };
