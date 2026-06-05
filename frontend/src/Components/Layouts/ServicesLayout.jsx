import React from "react";
import { Route, Routes } from "react-router-dom";
import { MainLayout } from "./Home/MainLayout";
import { ServicesPage } from "../../Pages/Services_Pages/ServiceHomePage/ServicesPage";
import { CleaningPage } from "../../Pages/Services_Pages/CleaningPage/CleaningPage";
import { CleaningBookingFlow } from "../../Pages/Services_Pages/CleaningBookingFlow/CleaningBookingFlow";
import { ProviderProfile } from "../../Pages/Services_Pages/ProviderProfilePage/ProviderProfile";
// import { ServiceDetail } from "../../Pages/Services_Pages/CleaningServicesDetail/ServiceDetail";
import { FumigationServices } from "../../Pages/Services_Pages/Fumigation_Pages/FumigationHomePage/FumigationServices";
import { FumigationBooking } from "../../Pages/Services_Pages/Fumigation_Pages/FumigationBookingPage/FumigationBooking";
import { CockroachControl } from "../../Pages/Services_Pages/Fumigation_Pages/PestControl/CockroachControl/CockroachControl";
import { TermiteTreatment } from "../../Pages/Services_Pages/Fumigation_Pages/PestControl/TermiteTreatment/TermiteTreatment";
import { RodentControl } from "../../Pages/Services_Pages/Fumigation_Pages/PestControl/RodentControl/RodentControl";
import { BedBugTreatment } from "../../Pages/Services_Pages/Fumigation_Pages/PestControl/BedBugTreatment/BedBugTreatment";
import { MosquitoControl } from "../../Pages/Services_Pages/Fumigation_Pages/PestControl/MosquitoControl/MosquitoControl";
import { CommercialFumigation } from "../../Pages/Services_Pages/Fumigation_Pages/PestControl/CommercialFumigation/CommercialFumigation";
import { AntControl } from "../../Pages/Services_Pages/Fumigation_Pages/PestControl/AntControl/AntControl";
import { BeeWaspRemoval } from "../../Pages/Services_Pages/Fumigation_Pages/PestControl/BeeWaspRemoval/BeeWaspRemoval";
import { ServiceDetailPage } from "../../Pages/Services_Pages/CleaningServicesDetail/ServiceDetailPage";
import { ServiceDetailHeader } from "../Servicesportion/Cleaning/CleaningDetailPage_Components/ServiceDetailHeader/ServiceDetailHeader";
import { CleaningServices } from "../../Pages/Services_Pages/CleaningServicesPage/CleaningServices";
import { MaidBookingFlow } from "../../Pages/Services_Pages/MaidBookingFlow/MaidBookingFlow";
import { ProtectedRoute } from "../ProtectedRoute";

const Services = () => {
  return (
    <>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/services" element={<ServicesPage />} />
          {/* cleaning routes */}
          <Route path="/cleaningpage" element={<CleaningPage />} />
          <Route path="/providerProfile/:id" element={<ProviderProfile />} />
          <Route path="/cleaning-service" element={<CleaningServices />} />
          <Route
            path="/cleaning/service/:serviceId"
            element={<ServiceDetailPage />}
          />
          <Route
            path="/cleaning/category/:categoryId"
            element={<ServiceDetailHeader />}
          />
          <Route
            path="/bookcleaning"
            element={
              <ProtectedRoute>
                <CleaningBookingFlow />
              </ProtectedRoute>
            }
          />
          <Route
            path="/maidbooking"
            element={
              <ProtectedRoute>
                <MaidBookingFlow />
              </ProtectedRoute>
            }
          />

          {/* fumigation routes */}

          <Route path="/fumigationpage" element={<FumigationServices />} />
          <Route
            path="/fumigation/booking"
            element={
              <ProtectedRoute>
                <FumigationBooking />
              </ProtectedRoute>
            }
          />
        </Route>
        <Route
          path="/fumigation/cockroachcontrol"
          element={<CockroachControl />}
        />
        <Route
          path="/fumigation/termitetreatment"
          element={<TermiteTreatment />}
        />
        <Route path="/fumigation/rodentcontrol" element={<RodentControl />} />
        <Route
          path="/fumigation/bed-bug-treatment"
          element={<BedBugTreatment />}
        />
        <Route
          path="/fumigation/mosquito-control"
          element={<MosquitoControl />}
        />
        <Route
          path="/fumigation/commercial-fumigation"
          element={<CommercialFumigation />}
        />
        <Route
          path="/fumigation/bee-wasp-removal"
          element={<BeeWaspRemoval />}
        />
        <Route path="/fumigation/ant-control" element={<AntControl />} />
      </Routes>
    </>
  );
};

export { Services };
