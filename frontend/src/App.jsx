import React from "react";
import { Route, Routes } from "react-router-dom";

import { Jobform } from "./Components/Jobportion/Jobform/Jobform";
import { Navbar } from "./Components/Navbar/Navbar";
import { JobHome } from "./Pages/JobHome/JobHome";
import { JobHomeSlider } from "./Pages/JobHome/JobHomeSlider/JobHomeSlider";
import { JobNavbar } from "./Components/Jobportion/JobNavBar/JobNavbar";
import { Offers } from "./Pages/JobHome/Job_offers_section/Offers";
import { Hero } from "./Pages/JobHome/Job-Hero_section/Hero";
import { Blog } from "./Pages/JobHome/Job_blog_section/Blog";
import { Footer } from "./Components/Footer/Footer";
import { Signup } from "./Components/Sign_up/Signup";
import { Login } from "./Components/Login/Login";

const App = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<Navbar />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/Jobhome" element={<JobHome />} />
        <Route path="/login" element={<Login/>} />
      </Routes>
    </>
  );
};

export { App };
