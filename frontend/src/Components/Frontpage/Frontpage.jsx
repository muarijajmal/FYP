import React from "react";
import "./Frontpage.css";
import { Link } from "react-router-dom";

const Frontpage = () => {
  return (
    <>
      <div className="front-container">
        <div className="left-frontpage">
          <div className="text">
            <h1>Find the perfect freelancers and services for your business</h1>
            <p>
              Work with talented people at the most affordable price to get the
              most out of your time and cost
            </p>
          </div>
          <div className="input-section">
            <div className="input">
              <i className="fa-solid fa-magnifying-glass"></i>
              <input type="text" placeholder="what are you looking for?" />
            </div>
            <div className="category-section">
              <div className="category">
                <Link to="">choose a category</Link>
                <i className="fa-solid fa-caret-down"></i>
              </div>
              <div className="category-dropdown">
                <ul>
                  <li>rooms cleanig</li>
                  <li>complete house cleanig</li>
                  <li>baby setting</li>
                  <li>elderly caring</li>
                  <li>fumigation and pest control </li>
                  <li>lundary </li>
                  <li>shoping </li>
                  <li>job seeking </li>
                  <li>post a job</li>
                </ul>
              </div>
            </div>
            <div className="serach-btn">
              <button>search</button>
            </div>
          </div>
          <div className="reviews-section">
            <div className="div-one same">
              <h1>990M</h1>
              <p>freelancers</p>
            </div>
            <div className="div-two same">
              <h1>990M</h1>
              <p>positive reviews</p>
            </div>
            <div className="div-three same">
              <h1>990M</h1>
              <p>order placed</p>
            </div>
            <div className="div-four same">
              <h1>990M</h1>
              <p>project completed</p>
            </div>
          </div>
        </div>
        <div className="right-frontpage">
          <div className="image-section">
            <div className="img-two">
              <img src="/Referpics/girlslogo.jpg" alt="" />
            </div>
            <div className="img-three">
              <img src="/Referpics/couplelogo.jpg" alt="" />
            </div>
          </div>
          <div className="cover-section">
            <div className="cover-one">
              <div className="logo">
                <i className="fa-solid fa-medal"></i>
              </div>
              <div className="text-section">
                <h4>proof of quality</h4>
                <p>Lorem, ipsum dolor sit amet.</p>
              </div>
            </div>
            <div className="cover-two">
              <div className="logo">
                <i className="fa-solid fa-medal"></i>
              </div>
              <div className="text-section">
                <h4>safe and secure</h4>
                <p>Lorem, ipsum dolor sit amet.</p>
              </div>
            </div>
            <div className="cover-three">
              <div className="text-section">
                <h4>50M+ professionals</h4>
                <img src="#" alt="there is a image" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export { Frontpage };
