import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { App } from "./App.jsx";
import { BrowserRouter } from "react-router-dom";
import { Navbar } from "./Components/Navbar/Navbar.jsx";
import { Footer } from "./Components/Footer/Footer.jsx";
import { PracticeApp } from "./PracticeApp.jsx";

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    {/* <App /> */}
    <PracticeApp />
  </BrowserRouter>,
);
