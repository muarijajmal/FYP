import React from "react";
import { ChevronLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import "./BackNavigation.css";

const BackNavigation = () => {
  const navigate = useNavigate();

  return (
    <div className="back-nav-container">
      <button onClick={() => navigate("/jobs/jobs")} className="back-btn">
        <ChevronLeft size={20} />
        <span>Return to Jobs </span>
      </button>
    </div>
  );
};

export { BackNavigation };
