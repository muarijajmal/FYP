import React from "react";
import { ChevronLeft } from "lucide-react";
import "./BackNavigation.css";
import { Link } from "react-router-dom";

const BackNavigation = () => {
  return (
    <>
      <nav className="backnav">
        <div className="backnav-container">
          <Link to="/jobhome" className="backnav-link">
            <ChevronLeft className="backnav-icon" />
            <span>Back to Jobs</span>
          </Link>
        </div>
      </nav>
    </>
  );
};

export { BackNavigation };
