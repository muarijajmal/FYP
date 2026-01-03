import React from "react";
import "./Hero.css";
import { JobHomeSlider } from "../JobHomeSlider/JobHomeSlider";


const Hero = () => {
  return (
    <>
      <div className="hero-section">
        <div className="overlay">        
        </div>
        <div className="slider">
          {/* <JobHomeSlider /> */}
        </div>
        <div className="hero-content">
          <h1>hire an expert helpers</h1>
          <p>we offer thousands of jobs</p>
          <div className="search-portion">
            <input type="text" placeholder="job title" />
            <input type="text" placeholder="city" />
            <select name="" id="">
              select any category
              <option value="">cleaning</option>
              <option value="">dash washing</option>
              <option value="">babysitting</option>
              <option value="">elder care</option>
              <option value="">patient care</option>
              <option value="">lundrey</option>
            </select>
            <button>
              <i className="fa-solid fa-magnifying-glass"></i>
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export { Hero };
