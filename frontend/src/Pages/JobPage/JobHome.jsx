import React, { useState } from "react";
import "./JobHome.css";
import { JobNavbar } from "../../Components/Jobportion/JobHomePage_Components/JobNavBar/JobNavbar";
import { Footer } from "../../Components/Home_Components/Footer/Footer";
import { JobHero } from "../../Components/Jobportion/JobHomePage_Components/JobHero/JobHero";
import { TopCategory } from "../../Components/Jobportion/JobHomePage_Components/JobCategory/TopCategory";
import { BecomeEmpolyee } from "../../Components/Jobportion/JobHomePage_Components/BecomeEmpolyee/BecomeEmpolyee";
import { JobWorking } from "../../Components/Jobportion/JobHomePage_Components/JobWorking/JobWorking";
import { Testimonials } from "../../Components/Home_Components/Testimonials/Testimonials";
import { BlogPreview } from "../../Components/Home_Components/BlogPreview/BlogPreview";
import { JobFilterBar } from "../../Components/Jobportion/JobHomePage_Components/JobFilterBar/JobFilterBar";
import { FeaturedOpportunities } from "../../Components/Jobportion/JobHomePage_Components/JobFeaturedOpportunities/FeaturedOpportunities";
import { AllJobsSection } from "../../Components/Jobportion/JobHomePage_Components/AllJobsSection/AllJobsSection";
import { TopCompanies } from "../../Components/Jobportion/JobHomePage_Components/TopCompanies/TopCompanies";
import { SalaryInsights } from "../../Components/Jobportion/JobHomePage_Components/SalaryInsights/SalaryInsights";

const JobHome = () => {
  return (
    <>
      <div className="jobhome-container">
        <JobNavbar />
        <JobHero />
        <JobFilterBar />
        <FeaturedOpportunities />
        <AllJobsSection />
        <TopCategory />
        <BecomeEmpolyee />
        <TopCompanies />
        <SalaryInsights />
        <JobWorking />
        <Testimonials />
        <BlogPreview />
        <Footer />
      </div>
    </>
  );
};

export { JobHome };
