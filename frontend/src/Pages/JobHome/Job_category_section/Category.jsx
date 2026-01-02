import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Category.css";

const Category = () => {
  // const [overlay, setOverlay] = useState(false);

  return (
    <>
      <div className="category-section">
        <h1>top Trending Categories</h1>
        <p>
          A better career is out there. We'll help you find it. We're your first
          step to becoming everything you want to be.
        </p>

        <div
          className="category-content"
        >
          <div className="job1  same">
            <img src="/serviesphoto/cleaning.avif" alt="" />
            <div className="overlay"></div>
            <i className="fa-solid fa-broom"></i>
            <Link to="">cleaning</Link>
          </div>
          <div className="job2 same">
            <img src="/serviesphoto/cooking.avif" alt="" />
            <div className="overlay"></div>
            <i className="fa-solid fa-utensils"></i>
            <Link to="">cooking</Link>
          </div>
          <div className="job3 same">
            <img src="/serviesphoto/laundry.avif" alt="" />
            <div className="overlay"></div>
            <i className="fa-solid fa-shirt"></i>
            <Link to="">Laundry</Link>
          </div>
          <div className="job4 same">
            <img src="/serviesphoto/babysitting.avif" alt="" />
            <div className="overlay"></div>
            <i className="fa-solid fa-baby"></i>
            <Link to="">babysitting</Link>
          </div>
          <div className="job5 same">
            <img src="/serviesphoto/elderlycare.avif" alt="" />
            <div className="overlay"></div>
            <i className="fa-solid fa-person-cane"></i>
            <Link to="">elder care</Link>
          </div>
          <div className="job6 same">
            <img src="/serviesphoto/fumigation.avif" alt="" />
            <div className="overlay"></div>
            <i className="fa-solid fa-bug-slash"></i>
            <Link to="">fumigation/pest control</Link>
          </div>
        </div>
        <div className="btn">
          <button>broswer all categories</button>
        </div>
      </div>
    </>
  );
};

export { Category };
