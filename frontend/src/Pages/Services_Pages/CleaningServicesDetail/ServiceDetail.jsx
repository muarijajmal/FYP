import React from "react";
import { ServiceDetailHeader } from "../../../Components/Servicesportion/Cleaning/CleaningDetailPage_Components/ServiceDetailHeader/ServiceDetailHeader";
import { CleaningDurationSection } from "../../../Components/Servicesportion/Cleaning/CleaningDetailPage_Components/CleaningDurationSection/CleaningDurationSection";
import { TopProviders } from "../../../Components/Servicesportion/Cleaning/CleaningPage_Components/TopProvidersSection/TopProviders";

const ServiceDetail = () => {
  return (
    <>
      <ServiceDetailHeader />
      <CleaningDurationSection />
      <TopProviders />
    </>
  );
};

export { ServiceDetail };
