import React from "react";
import { BackNavigation } from "../../../Components/Jobportion/JobComponents/JobBackNavigation/BackNavigation";
import { JobBanner } from "../../../Components/Jobportion/JobDetailPage_Components/JobBannerSection/JobBanner";
import { JobContent } from "../../../Components/Jobportion/JobDetailPage_Components/JobContentSection/JobContent";

const JobDetail = () => {
  
  return (
    <>
      <BackNavigation />
      <JobBanner/>
      <JobContent/>
    </>
  );
};

export { JobDetail };
