import React, { useState } from "react";
import "./Serviceportion.css";
import { Cleaning } from "../Cleaning/Cleaning";
import { Fumigation } from "../Fumigation/Fumigation";
import { Jobportion } from "../Jobs/Jobportion";
import { Product } from "../Products/Product";

const Serviceportion = () => {
  const [display, setDisplay] = useState("Cleaning");
  return (
    <>
      <div className="service-container">
        <div className="service-header">
          <div className="left-side-header">
            <h1>Popular Services</h1>
            <p>Most viewed and all-time top-selling services</p>
          </div>
          <div className="right-side-header">
            <div className="service-portion-btn">
              <button onClick={() => setDisplay("Cleaning")}>cleaning</button>
              <button onClick={() => setDisplay("Fumigation")}>
                fumigation
              </button>
              <button onClick={() => setDisplay("Product")}>products</button>
              <button onClick={() => setDisplay("Job")}>jobs</button>
            </div>
          </div>
        </div>
        {display === "Cleaning" && (
          <div className="cleaning-div">
            <Cleaning />
          </div>
        )}
        {display === "Fumigation" && (
          <div className="fumigation-div">
            <Fumigation />
          </div>
        )}
        {display === "Job" && (
          <div className="job-div">
            <Jobportion />
          </div>
        )}
        {display === "Product" && (
          <div className="products-div">
            <Product />
          </div>
        )}
        <div className="service-btn">
          <button>
            all services<i className="fa-solid fa-square-arrow-up-right"></i>
          </button>
        </div>
      </div>
    </>
  );
};

export { Serviceportion };
