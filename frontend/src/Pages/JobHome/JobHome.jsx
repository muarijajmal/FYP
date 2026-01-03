import React, { useState } from "react";
import "./JobHome.css";
import { Link } from "react-router-dom";
import { JobHomeSlider } from "./JobHomeSlider/JobHomeSlider";
import { JobNavbar } from "../../Components/Jobportion/JobNavBar/JobNavbar";
import { Hero } from "./Job-Hero_section/Hero";
import { Category } from "./Job_category_section/Category";
import { Empolyee } from "./Job_empolyee_section/Empolyee";
import { Offers } from "./Job_offers_section/Offers";
import { Working } from "./Job_Working_section/Working";
import { Blog } from "./Job_blog_section/Blog";
import { Footer } from "../../Components/Footer/Footer";

const JobHome = () => {
  // const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <>
      <div className="home-container">
        {/* <div className={sidebarOpen ? "overlay" : ""}></div> */}
        <JobNavbar/>
        <Hero/>
        <Category/>
        <Empolyee/>
        <Offers/>
        <Working/>
        <Blog/>
        <Footer/>
      </div>
    </>
  );
};

export { JobHome };
