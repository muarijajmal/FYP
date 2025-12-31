import React from "react";
import { Link } from "react-router-dom";
import "./Category.css"

const Category = () => {
  return (
    <>
      <div className="category-section">
        <h1>top Trending Categories</h1>
        <p>
          A better career is out there. We'll help you find it. We're your first
          step to becoming everything you want to be.
        </p>

        <div className="category-content">
          <div className="job1  same">
            <i className="fa-solid fa-broom"></i>
            <Link href="">cleaning</Link>
          </div>
          <div className="job2 same">
            <i className="fa-solid fa-utensils"></i>
            <Link href="">cooking</Link>
          </div>
          <div className="job3 same">
            <i className="fa-solid fa-shirt"></i>
            <Link href="">Laundry</Link>
          </div>
          <div className="job4 same">
            <i className="fa-solid fa-baby"></i>
            <Link href="">babysitting</Link>
          </div>
          <div className="job5 same">
            <i className="fa-solid fa-person-cane"></i>
            <Link href="">elder care</Link>
          </div>
          <div className="job6 same">
            <i className="fa-solid fa-bug-slash"></i>
            <Link href="">fumigation/pest control</Link>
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
