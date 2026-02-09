import React, { useState } from "react";
import "./Offers.css";

const Offers = () => {
  const [display, setDisplay] = useState("top-companies");

  return (
    <>
      <div className="offer-section">
        <h1>Companies & job offers</h1>
        <p>
          It's easy. Simply post a job you need completed and receive
          competitive bids from freelancers within minutes
        </p>
        <div className="offer-buttons">
          <button
            style={{
              backgroundColor:
                display === "top-companies" ? "rgb(37, 173, 96)" : "",
              color: display === "job-opening" ? "black" : "white",
            }}
            onClick={() => setDisplay("top-companies")}
          >
            top companies
          </button>
          <button
            style={{
              backgroundColor:
                display === "job-opening" ? "rgb(37, 173, 96)" : "",
              color: display === "job-opening" ? "white" : "black",
            }}
            onClick={() => setDisplay("job-opening")}
          >
            job opening
          </button>
        </div>

        {display === "top-companies" && (
          <div className="top-companies">
            <div className="section1">
              <div className="company-logo">
                <img src="/Referpics/cleaninglogo.jpg" alt="" />
              </div>
              <div className="company-details">
                <h3 className="name">company name</h3>
                <div className="sub-companydetails-data">
                  <div className="location">
                    <i className="fa-solid fa-location-dot"></i>
                    <p>Chicago, Michigan</p>
                  </div>
                  <div className="seats">
                    <i className="fa-solid fa-bag-shopping"></i>
                    <p>32 open position</p>
                  </div>
                  <div className="verify">
                    <i className="fa-solid fa-check"></i>
                    <p>Verified</p>
                  </div>
                  <div className="rating">
                    <p>4.9</p>
                  </div>
                </div>
              </div>
              <div className="company-list button">
                <button>view profile</button>
              </div>
            </div>
            <div className="section1">
              <div className="company-logo">
                <img src="/Referpics/cleaninglogo.jpg" alt="" />
              </div>
              <div className="company-details">
                <h3 className="name">company name</h3>
                <div className="sub-companydetails-data">
                  <div className="location">
                    <i className="fa-solid fa-location-dot"></i>
                    <p>Chicago, Michigan</p>
                  </div>
                  <div className="seats">
                    <i className="fa-solid fa-bag-shopping"></i>
                    <p>32 open position</p>
                  </div>
                  <div className="verify">
                    <i className="fa-solid fa-check"></i>
                    <p>Verified</p>
                  </div>
                  <div className="rating">
                    <p>4.9</p>
                  </div>
                </div>
              </div>
              <div className="company-list button">
                <button>view profile</button>
              </div>
            </div>
            <div className="section1">
              <div className="company-logo">
                <img src="/Referpics/cleaninglogo.jpg" alt="" />
              </div>
              <div className="company-details">
                <h3 className="name">company name</h3>
                <div className="sub-companydetails-data">
                  <div className="location">
                    <i className="fa-solid fa-location-dot"></i>
                    <p>Chicago, Michigan</p>
                  </div>
                  <div className="seats">
                    <i className="fa-solid fa-bag-shopping"></i>
                    <p>32 open position</p>
                  </div>
                  <div className="verify">
                    <i className="fa-solid fa-check"></i>
                    <p>Verified</p>
                  </div>
                  <div className="rating">
                    <p>4.9</p>
                  </div>
                </div>
              </div>
              <div className="company-list button">
                <button>view profile</button>
              </div>
            </div>
            <div className="btn">
              <button>broswer more companies</button>
            </div>
          </div>
        )}

        {display === "job-opening" && (
          <div className="job-opening">
            <div className="section1">
              <div className="company-logo">
                <img src="/Referpics/cleaninglogo.jpg" alt="" />
              </div>
              <div className="company-details">
                <h3 className="name">company name</h3>
                <div className="sub-companydetails-data">
                  <div className="location">
                    <i className="fa-solid fa-location-dot"></i>
                    <p>Chicago, Michigan</p>
                  </div>
                  <div className="timing">
                    <i className="fa-regular fa-clock"></i>
                    <p>4.00 AM</p>
                  </div>
                  <div className="verify">
                    <i className="fa-solid fa-check"></i>
                    <p>Verified</p>
                  </div>
                  <div className="rating">
                    <p>4.9</p>
                  </div>
                </div>
              </div>
              <div className="company-list button">
                <button>Apply now</button>
              </div>
            </div>
            <div className="section1">
              <div className="company-logo">
                <img src="/Referpics/cleaninglogo.jpg" alt="" />
              </div>
              <div className="company-details">
                <h3 className="name">company name</h3>
                <div className="sub-companydetails-data">
                  <div className="location">
                    <i className="fa-solid fa-location-dot"></i>
                    <p>Chicago, Michigan</p>
                  </div>
                  <div className="timing">
                    <i className="fa-regular fa-clock"></i>
                    <p>3.00 AM</p>
                  </div>
                  <div className="verify">
                    <i className="fa-solid fa-check"></i>
                    <p>Verified</p>
                  </div>
                  <div className="rating">
                    <p>4.9</p>
                  </div>
                </div>
              </div>
              <div className="company-list button">
                <button>apply now</button>
              </div>
            </div>
            <div className="section1">
              <div className="company-logo">
                <img src="/Referpics/cleaninglogo.jpg" alt="" />
              </div>
              <div className="company-details">
                <h3 className="name">company name</h3>
                <div className="sub-companydetails-data">
                  <div className="location">
                    <i className="fa-solid fa-location-dot"></i>
                    <p>Chicago, Michigan</p>
                  </div>
                  <div className="timing">
                    <i className="fa-regular fa-clock"></i>
                    <p>2.00 AM</p>
                  </div>
                  <div className="verify">
                    <i className="fa-solid fa-check"></i>
                    <p>Verified</p>
                  </div>
                  <div className="rating">
                    <p>4.9</p>
                  </div>
                </div>
              </div>
              <div className="company-list button">
                <button> apply now</button>
              </div>
            </div>
            <div className="btn">
              <button>broswer more jobs</button>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export { Offers };
