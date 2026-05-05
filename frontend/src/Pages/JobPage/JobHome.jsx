import React, { useState } from "react";
import "./JobHome.css";
import { JobNavbar } from "../../Components/Jobportion/JobHomePage_Components/JobNavBar/JobNavbar";
import { Footer } from "../../Components/Home_Components/Footer/Footer";
import { JobHero } from "../../Components/Jobportion/JobHomePage_Components/JobHero/JobHero";
import { TopCategory } from "../../Components/Jobportion/JobHomePage_Components/JobCategory/TopCategory";
import { BecomeEmployee } from "../../Components/Jobportion/JobHomePage_Components/BecomeEmpolyee/BecomeEmployee";
import { JobWorking } from "../../Components/Jobportion/JobHomePage_Components/JobWorking/JobWorking";
import { Testimonials } from "../../Components/Home_Components/Testimonials/Testimonials";
import { BlogPreview } from "../../Components/Home_Components/BlogPreview/BlogPreview";
import { JobFilterBar } from "../../Components/Jobportion/JobHomePage_Components/JobFilterBar/JobFilterBar";
import { FeaturedOpportunities } from "../../Components/Jobportion/JobHomePage_Components/JobFeaturedOpportunities/FeaturedOpportunities";
import { AllJobsSection } from "../../Components/Jobportion/JobHomePage_Components/AllJobsSection/AllJobsSection";
import { TopCompanies } from "../../Components/Jobportion/JobHomePage_Components/TopCompanies/TopCompanies";
import { SalaryInsights } from "../../Components/Jobportion/JobHomePage_Components/SalaryInsights/SalaryInsights";
import { PopularLocations } from "../../Components/Jobportion/JobHomePage_Components/PopularLocations/PopularLocations";
import { JobAlertSubscription } from "../../Components/Jobportion/JobHomePage_Components/JobAlertSubscription/JobAlertSubscription";
import { WhyWorkWithUs } from "../../Components/Jobportion/JobHomePage_Components/WhyWorkWithUs/WhyWorkWithUs";
import { SafetyVerification } from "../../Components/Jobportion/JobHomePage_Components/SafetyVerification/SafetyVerification";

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
        <BecomeEmployee />
        <TopCompanies />
        <SalaryInsights />
        <JobWorking />
        <PopularLocations />
        <JobAlertSubscription />
        <WhyWorkWithUs />
        <Testimonials />
        <BlogPreview />
        <SafetyVerification />
        <Footer />
      </div>
    </>
  );
};

export { JobHome };
