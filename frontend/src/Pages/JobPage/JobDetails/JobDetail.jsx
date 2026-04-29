import React from "react";
import { BackNavigation } from "../../../Components/Jobportion/JobComponents/JobBackNavigation/BackNavigation";
import { JobBanner } from "../../../Components/Jobportion/JobDetailPage_Components/JobBannerSection/JobBanner";
import { JobContent } from "../../../Components/Jobportion/JobDetailPage_Components/JobContentSection/JobContent";
import { JobSidebar } from "../../../Components/Jobportion/JobDetailPage_Components/JobSidebarSection/JobSidebar";
import "./JobDetail.css";
import { Footer } from "../../../Components/Home_Components/Footer/Footer";
import { useParams } from "react-router-dom";

const JobDetail = () => {
  const { id } = useParams();
  console.log(id);
  

  return (
    <>
      <BackNavigation />
      <JobBanner jobId={id} />
      <div className="jobcontainer">
        <div className="jobcontent">
          <JobContent />
        </div>
        <JobSidebar />
      </div>
      <Footer />
    </>
  );
};

export { JobDetail };
