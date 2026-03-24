import React from "react";
import { Route, Routes } from "react-router-dom";
import { MainLayout } from "./Home/MainLayout";
import { ServicesPage } from "../../Pages/Services_Pages/ServicesPage/ServicesPage";
import { CleaningPage } from "../../Pages/Services_Pages/CleaningPage/CleaningPage";
import { CleaningBookingFlow } from "../../Pages/Services_Pages/CleaningBookingFlow/CleaningBookingFlow";
import { ProviderProfile } from "../../Pages/Services_Pages/ProviderProfilePage/ProviderProfile";
import { ServiceDetail } from "../../Pages/Services_Pages/CleaningServicesDetail/ServiceDetail";
import { FumigationServices } from "../../Pages/Services_Pages/Fumigation_Pages/FumigationHomePage/FumigationServices";
import { FumigationBooking } from "../../Pages/Services_Pages/Fumigation_Pages/FumigationBookingPage/FumigationBooking";

const Services = () => {
  return (
    <>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/fumigationPage" element={<FumigationServices />} />
          <Route path="/fumigationBooking" element={<FumigationBooking />} />
          {/* <Route path="/cleaning" element={<Cleaning />} /> */}
          <Route path="/cleaningPage" element={<CleaningPage />} />
          <Route path="/bookcleaning" element={<CleaningBookingFlow />} />
          <Route path="/providerProfile" element={<ProviderProfile />} />
          <Route path="/detailpage" element={<ServiceDetail />} />

        </Route>
      </Routes>
    </>
  );
};

export { Services };
