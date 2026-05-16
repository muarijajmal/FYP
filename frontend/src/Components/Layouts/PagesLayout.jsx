import React from "react";
import { Route, Routes } from "react-router-dom";
import { CVBuilder } from "../../Pages/CVBuilder/CVBuilder";
import { TermsCondition } from "../../Pages/TermsAndConditions/TermsCondition";
import { About } from "../../Pages/AboutPage/About";
import { Contactpage } from "../../Pages/Contactpage/ContactUs";
import { MainLayout } from "./Home/MainLayout";
import { ContactForm } from "../Sub_Components/ContactForm/ContactForm";
import { InterviewTraining } from "../../Pages/InterviewPrep/InterviewTraining";
import { BlogModule } from "../../Pages/BlogPage/Blog";
import { ProtectedRoute } from "../ProtectedRoute";

const PagesLayout = () => {
  return (
    <>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/terms" element={<TermsCondition />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contactpage />} />
          <Route path="/form" element={<ContactForm />} />
          <Route path="/interview-prep" element={<InterviewTraining />} />
          <Route path="/blogs" element={<BlogModule />} />
          <Route
            path="/cvbuilder"
            element={
              <ProtectedRoute>
                <CVBuilder />
              </ProtectedRoute>
            }
          />
        </Route>
      </Routes>
    </>
  );
};

export { PagesLayout };
