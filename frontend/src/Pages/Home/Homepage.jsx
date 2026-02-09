import React from "react";
import "./Homepage.css";
import { Navbar } from "../../Components/Navbar/Navbar";
import { Frontpage } from "../../Components/Frontpage/Frontpage";
import { Needportion } from "../../Components/Needpage/Needportion";
import { Serviceportion } from "../../Components/Servicesportion/Serviceportion/Serviceportion";
import { Contact } from "../../Components/Contactportion/Contact";
import { Freelancerportion } from "../../Components/Freelancersreview/Freelancerportion";
import { Footer } from "../../Components/Footer/Footer";

const Homepage = () => {
  return (
    <>
      <div className="home-container">
        <Navbar />
        <Frontpage />
        <Needportion />
        <Serviceportion />
        <Contact />
        <Freelancerportion/>
        <Footer/>
      </div>
    </>
  );
};

export { Homepage };
