import React, { useState } from "react";
import "./JobHome.css";
import { JobNavbar } from "../../Components/Jobportion/JobNavBar/JobNavbar";
// import { Empolyee } from "./Job_empolyee_section/Empolyee";
// import { Offers } from "./Job_offers_section/Offers";
// import { Working } from "./Job_Working_section/Working";
// import { Blog } from "./Job_blog_section/Blog";
import { Footer } from "../../Components/Footer/Footer";
import { Hero } from "../../Components/Jobportion/Job-Hero_section/Hero";

const JobHome = () => {
  return (
    <>
      <div className="jobhome-container">
        <JobNavbar />
        < Hero/>
        <Category/>
        <Empolyee/>
        <Offers />
        <Working />
        <Blog/>
        <Footer />
      </div>
    </>
  );
};

export { JobHome };
