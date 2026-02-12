import React from "react";
import "./Error404.css";
import { useNavigate } from "react-router-dom";

const Error404 = () => {
  const navigate = useNavigate();

  return (
    <>
      <div className="error-container">
        <div className="left-error-side">
          <img src="/serviesphoto/error.jpg" alt="" />
        </div>
        <div className="right-error-side">
          <img src="/serviesphoto/icon-error.png" alt="" />
          <h3>Oops! It looks like you're lost.</h3>
          <p>
            The page you're looking for isn't available. Try to search again or
            use the go to.
          </p>
          <button onClick={() => navigate("/")}>
            back to home page
            <i className="fa-solid fa-square-arrow-up-right"></i>
          </button>
        </div>
      </div>
    </>
  );
};

export { Error404 };
