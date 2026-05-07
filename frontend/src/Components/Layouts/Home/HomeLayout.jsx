import React from "react";
import { Routes, Route } from "react-router-dom";
import { MainLayout } from "./MainLayout";
import { Signup } from "../../Sub_Components/Sign_up/Signup";
import { Login } from "../../Sub_Components/Login/Login";
import { Homepage } from "../../../Pages/Home/Homepage";
import { Error404 } from "../../Error404/Error404";
import { ForgotPassword } from "../../Sub_Components/ForgotPassword/ForgotPassword";
import { ResetPassword } from "../../Sub_Components/ResetPassword/ResetPassword";

const HomeLayout = () => {
  return (
    <>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Homepage />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login />} />
          <Route path="/forgetpassword" element={<ForgotPassword />} />
          <Route path="/resetpassword" element={<ResetPassword />} />
        </Route>

      </Routes>
    </>
  );
};

export { HomeLayout };
