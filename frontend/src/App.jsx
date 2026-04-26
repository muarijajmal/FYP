import React from "react";

import { JobLayout } from "./Components/Layouts/JobLayout";
import { HomeLayout } from "./Components/Layouts/Home/HomeLayout";
import { PagesLayout } from "./Components/Layouts/PagesLayout";
import { BlogLayout } from "./Components/Layouts/BlogLayout";
import { Services } from "./Components/Layouts/ServicesLayout";
import { MarketLayout } from "./Components/Layouts/MarketLayout";
import { DashboardLayout } from "./Components/Layouts/DashboardLayout";

const App = () => {
  return (
    <>
      <PagesLayout />
      <HomeLayout />
      <JobLayout />
      <BlogLayout/>
      <Services/>
      <MarketLayout/>
      <DashboardLayout/>
    </>
  );
};

export { App };
