import React, { useState } from "react";
import "./JobHome.css";
import { JobNavbar } from "../../Components/Jobportion/JobNavBar/JobNavbar";
import { Footer } from "../../Components/Home_Components/Footer/Footer";
import { JobHero } from "../../Components/Jobportion/JobHero/JobHero";
import { Category } from "../../Components/Jobportion/Job_category_section/Category";
import { Empolyee } from "../../Components/Jobportion/Job_empolyee_section/Empolyee";
import { Offers } from "../../Components/Jobportion/Job_offers_section/Offers";
import { Working } from "../../Components/Jobportion/Job_Working_section/Working";
import { Blog } from "../../Components/Jobportion/Job_blog_section/Blog";
import { Testimonials } from "../../Components/Home_Components/Testimonials/Testimonials";
import { JobStates } from "../../Components/Jobportion/JobHero/JobState/JobStates";

const JobHome = () => {
  return (
    <>
      <div className="jobhome-container">
        <JobNavbar />
        <JobHero />
       
        <Category />
        <Empolyee />
        <Offers />
        <Working />
        <Testimonials />
        <Blog />
        <Footer />
      </div>
    </>
  );
};

export { JobHome };
