import React from "react";
import { FumigationHero } from "../../../../Components/Servicesportion/Fumigation/FumigationServices_Components/FumigationHero/FumigationHero";
import { FumigationServicesPortion } from "../../../../Components/Servicesportion/Fumigation/FumigationServices_Components/FumigationServices_Section/FumigationServicesPortion";
import { FumigationProcess } from "../../../../Components/Servicesportion/Fumigation/FumigationServices_Components/FumigationProcess_Section/FumigationProcess";
import { FumigationSafety } from "../../../../Components/Servicesportion/Fumigation/FumigationServices_Components/FumigationSafety_Section/FumigationSafety";
import { FumigationPricing } from "../../../../Components/Servicesportion/Fumigation/FumigationServices_Components/FumigationPricing_Section/FumigationPricing";
import { FumigationFAQ } from "../../../../Components/Servicesportion/Fumigation/FumigationServices_Components/FumigationFAQ_Section/FumigationFAQ";
import { FumigationCTA } from "../../../../Components/Servicesportion/Fumigation/FumigationServices_Components/FumigationCTA_Section/FumigationCTA";
import { FumigationFeatures } from "../../../../Components/Servicesportion/Fumigation/FumigationServices_Components/FumigationFeatures/FumigationFeatures";

const FumigationServices = () => {
  return (
    <>
      <FumigationHero />
      <FumigationFeatures />
      <FumigationServicesPortion />
      <FumigationProcess />
      <FumigationSafety />
      <FumigationPricing />
      <FumigationFAQ />
      <FumigationCTA />
    </>
  );
};

export { FumigationServices };
