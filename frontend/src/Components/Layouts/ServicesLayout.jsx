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
// import { Product } from "../Servicesportion/Products/Product";

const Services = () => {
  return (
    <>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/cleaningPage" element={<CleaningPage />} />
          <Route path="/providerProfile" element={<ProviderProfile />} />
          <Route
            path="/cleaning/category/:categoryId"
            element={<ServiceDetail />}
          />
          <Route path="/bookcleaning" element={<CleaningBookingFlow />} />
          <Route path="/fumigationPage" element={<FumigationServices />} />
          <Route path="/fumigation/booking" element={<FumigationBooking />} />

          {/* <Route path="/prodect"  element={<Product/>} /> */}
        </Route>
      </Routes>
    </>
  );
};

export { Services };
