import React from "react";
import { BackNavigation } from "../../../Components/Jobportion/JobComponents/JobBackNavigation/BackNavigation";
import { JobBanner } from "../../../Components/Jobportion/JobDetailPage_Components/JobBannerSection/JobBanner";
import { JobContent } from "../../../Components/Jobportion/JobDetailPage_Components/JobContentSection/JobContent";
import { JobSidebar } from "../../../Components/Jobportion/JobDetailPage_Components/JobSidebarSection/JobSidebar";
import "./JobDetail.css";
import { Footer } from "../../../Components/Home_Components/Footer/Footer";

const JobDetail = () => {
  return (
    <>
      <BackNavigation />
      <JobBanner />
      <div className="jobcontainer">
        <div className="jobcontent">
          <JobContent />
        </div>
        <JobSidebar />
      </div>
      <Footer/>
    </>
  );
};

export { JobDetail };
