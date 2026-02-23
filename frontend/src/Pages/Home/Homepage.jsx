import React from "react";
import "./Homepage.css";
import { Frontpage } from "../../Components/Home_Components/Frontpage/Frontpage";
import { Needportion } from "../../Components/Home_Components/Needpage/Needportion";
import { Serviceportion } from "../../Components/Servicesportion/Serviceportion/Serviceportion";
import { Contact } from "../../Components/Home_Components/Contactportion/Contact";
import { Freelancerportion } from "../../Components/Home_Components/Freelancersreview/Freelancerportion";

const Homepage = () => {
  return (
    <>
      <div className="home-container">
        <Frontpage />
        <Needportion />
        <Serviceportion />
        <Contact />
        <Freelancerportion/>
        
      </div>
    </>
  );
};

export { Homepage };
