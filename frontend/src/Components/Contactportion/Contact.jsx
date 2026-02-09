import React from "react";
import "./Contact.css";

const Contact = () => {
  return (
    <>
      <div className="contact-container">
        <div className="left-side-contact">
          <p>For clients</p>
          <h3>Find talent your way</h3>
          <p className="para1">
            Work with the largest network of independent professionals and get
            things done—from quick turnarounds to big transformations.
          </p>
          <button>
            contact us <i className="fa-solid fa-square-arrow-up-right"></i>
          </button>
        </div>
        <div className="right-side-contact">
          <div className="image">
            <img src="/Referpics/girlslogo.jpg" alt="" />
          </div>
          <div className="contact-content">
            <div className="c-one">
              <i className="fa-regular fa-circle-check"></i>
              <p>The best for every budget</p>
            </div>
            <div className="c-one">
              <i className="fa-regular fa-circle-check"></i>
              <p>Quality work done quickly</p>
            </div>
            <div className="c-one">
              <i className="fa-regular fa-circle-check"></i>
              <p>Protected payments, every time</p>
            </div>
            <div className="c-one">
              <i className="fa-regular fa-circle-check"></i>
              <p>24/7 support</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export { Contact };
