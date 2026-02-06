import React from "react";
import "./Navbar.css";
import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  return (
    <>
      <div className="navbar-container">
        <div className="logo">
          <h1>services</h1>
        </div>
        <div className="category">
          <i className="fa-solid fa-table-cells-large"></i>
          <h2>category</h2>
        </div>
        <div className="pages">
          <Link to="">home</Link>
          <div className="home-drop-down"></div>
          <Link to="">browse job</Link>
          <div className="job_dropdown">
            <ul>
              <li>
                <a href="">services</a>
              </li>
              <li>
                <a href="">jobs</a>
              </li>
              <li>
                <a href="">projects</a>
              </li>
            </ul>
          </div>
          <Link to="">users</Link>
          <div className="user_drop-down">
            <ul>
              <li>
                <a href="">freelancers</a>
              </li>
              <li>
                <a href="">employers</a>
              </li>
              <li>
                <a href="">service seeker</a>
              </li>
            </ul>
          </div>
          <Link to="">blogs</Link>
          <Link to="">pages</Link>
        </div>
        <div className="search">
          <i className="fa-solid fa-magnifying-glass"></i>
        </div>
        <div className="seller">
          <Link to="">Become a Seller</Link>
        </div>
        <div className="access">
          <Link to="">login</Link>
          <Link to="">sign up</Link>
        </div>
      </div>
    </>
  );
};

export { Navbar };
