import React from "react";
import "./Navbar.css";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <>
      <div className="navbar-container">
        <div className="logo">
          <h1>Helping Devs</h1>
        </div>
        <div className="right-container">
          <div className="pages">
            <a href="">about us </a>
            <div className="drop-links">
              <span>
                Services
                <div className="links">
                              
                  <ul>
                    <li>
                      <Link href="">Cleaning Services</Link>
                    </li>
                    <li>
                      <Link href="">Job Finder</Link>
                    </li>
                    <li>
                      <Link href="">market</Link>
                    </li>
                  </ul>
                </div>
              </span>
            </div>
            <Link href=""> blog </Link>
            <Link href=""> pages </Link>
            <Link href=""> contact us </Link>
          </div>
          <div className="search">
            <i className="fa-solid fa-magnifying-glass"></i>
          </div>
          <div className="cart">
            <i className="fa-solid fa-cart-shopping"></i>
          </div>
          <div className="slider-contact">
            <span className="material-symbols-outlined">grid_view</span>
          </div>
        </div>
      </div>
    </>
  );
};

export { Navbar };
