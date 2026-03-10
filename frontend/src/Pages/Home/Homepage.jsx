import React from "react";
import "./Homepage.css";
import { HeroSection } from "../../Components/Home_Components/Herosection/HeroSection";
import { States } from "../../Components/Home_Components/StatesSection/States";
import { Features } from "../../Components/Home_Components/FeaturesSection/Features";
import { HowItWork } from "../../Components/Home_Components/HowItWorks/HowItWork";
import { Testimonials } from "../../Components/Home_Components/Testimonials/Testimonials";
import { BlogPreview } from "../../Components/Home_Components/BlogPreview/BlogPreview";
import { CallToAction } from "../../Components/Home_Components/CallToAction/CallToAction";

const Homepage = () => {
  return (
    <>
      <div className="home-container">
        <HeroSection />
        <States />
        <Features />
        <HowItWork />
        <Testimonials />
        <BlogPreview />
        <CallToAction />
      </div>
    </>
  );
};

export { Homepage };
