import React from "react";
import "./Navbar.css";
import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  return (
    <>
      <header>
        <nav className="navbar-container">
          <div className="left-navbar">
            <div className="logo">
              <img src="/serviesphoto/logo.jpg" alt="" />
              <p>services</p>
            </div>
            <div className="category">
              <i className="fa-solid fa-table-cells-large"></i>
              <h3>category</h3>
            </div>
            <div className="pages">
              <Link to="">home</Link>
              <div className="job-section">
                <Link to="">
                  browse<i className="fa-solid fa-caret-down"></i>
                </Link>
                <div className="job_dropdown">
                  <ul>
                    <li>
                      <Link to="">services</Link>
                    </li>
                    <li>
                      <Link to="/jobhome">jobs</Link>
                    </li>
                    <li>
                      <Link to="">projects</Link>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="user-section">
                <Link to="">
                  users<i className="fa-solid fa-caret-down"></i>
                </Link>
                <div className="user_dropdown">
                  <ul>
                    <li>
                      <Link to="">freelancers</Link>
                    </li>
                    <li>
                      <Link to="">employers</Link>
                    </li>
                    <li>
                      <Link to="">service seeker</Link>
                    </li>
                  </ul>
                </div>
              </div>
              <Link to="">blogs</Link>
              <div className="pages-section">
                <Link to="">
                  pages<i className="fa-solid fa-caret-down"></i>
                </Link>
                <div className="page_dropdown">
                  <ul>
                    <li>
                      <Link to="/contact">contact us</Link>
                    </li>
                    <li>
                      <Link to="/about">about</Link>
                    </li>

                    <li>
                      <Link to="/terms">terms</Link>
                    </li>
                    <li>
                      <Link to="/cvbuilder">CV Builder</Link>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
          <div className="right-navbar">
            <div className="search">
              <i className="fa-solid fa-magnifying-glass"></i>
            </div>
            <div className="seller">
              <Link to="">Become a Seller</Link>
            </div>
            <div className="access">
              <div className="login">
                <Link to="/login">login</Link>
              </div>
              <div className="signup">
                <Link to="/signup">sign up</Link>
              </div>
            </div>
          </div>
        </nav>
      </header>
    </>
  );
};

export { Navbar };
