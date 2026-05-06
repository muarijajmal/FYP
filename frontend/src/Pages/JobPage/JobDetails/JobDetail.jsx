import React from "react";
import { useState } from "react";
import { JobBanner } from "../../../Components/Jobportion/JobDetailPage_Components/JobBannerSection/JobBanner";
import { JobContent } from "../../../Components/Jobportion/JobDetailPage_Components/JobContentSection/JobContent";
import { JobSidebar } from "../../../Components/Jobportion/JobDetailPage_Components/JobSidebarSection/JobSidebar";
import { Footer } from "../../../Components/Home_Components/Footer/Footer";
import { useParams } from "react-router-dom";
import { ChevronLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import "./JobDetail.css";
import { jobs } from "../Job";
import { ApplyModal } from "../../../Components/Jobportion/JobHomePage_Components/ApplyModel";

const JobDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);

  const jobData = jobs.find((j) => j.id === parseInt(id)) || jobs[0];

  return (
    <div className="job-detail-page">
      <div className="back-bar">
        <div className="container">
          <button onClick={() => navigate(-1)} className="back-link">
            <ChevronLeft size={18} />
            Back to Listings
          </button>
        </div>
      </div>

      <JobBanner job={jobData} />

      <div className="job-detail-container">
        <div className="job-detail-layout">
          <div className="job-detail-main">
            <JobContent job={jobData} />
          </div>
          <div className="job-detail-aside">
            <JobSidebar
              job={jobData}
              onApplyClick={() => setIsApplyModalOpen(true)}
            />
          </div>
        </div>
      </div>

      <ApplyModal
        isOpen={isApplyModalOpen}
        onClose={() => setIsApplyModalOpen(false)}
        jobData={jobData}
      />

      <Footer />
    </div>
  );
};

export { JobDetail };
