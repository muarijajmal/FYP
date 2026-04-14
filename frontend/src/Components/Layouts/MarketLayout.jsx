import React from "react";
import { Route, Routes } from "react-router-dom";
import { MarketHomePage } from "../../Pages/MarketplacePage/MarketHomePage/MarketHomePage";


const MarketLayout = () => {
  return (
    <>
      <Routes>
         <Route path="/markethomrpage"  element={<MarketHomePage/>} />
      </Routes>
    </>
  );
};

export { MarketLayout };
