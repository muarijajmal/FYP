import React from "react";
import { AboutHero } from "../../Components/About_Components/AboutHero/AboutHero";
import { MissionVision } from "../../Components/About_Components/MissionVision/MissionVision";
import { States } from "../../Components/Home_Components/StatesSection/States";
import { TeamSection } from "../../Components/About_Components/TeamSection/TeamSection";
import { WhyChoose } from "../../Components/About_Components/WhyChoose/WhyChoose";
import { CallToAction } from "../../Components/Home_Components/CallToAction/CallToAction";

const About = () => {
  
  return (
    <>
      <AboutHero />
      <MissionVision />
      <States />
      <TeamSection />
      <WhyChoose/>
      <CallToAction/>
    </>
  );
};

export { About };
