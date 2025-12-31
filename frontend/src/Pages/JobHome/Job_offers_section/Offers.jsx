import React from 'react'
import "./Offers.css"

const Offers = () => {
  return (
    <>
      <div className="offer-section">
          <h1>Companies & job offers</h1>
          <p>
            It's easy. Simply post a job you need completed and receive
            competitive bids from freelancers within minutes
          </p>
          <div className="offer-buttons">
            <button>top companies</button>
            <button>job opening</button>
          </div>
          <div className="top-companies">
            <div className="section1">
              <div className="company-logo">
                <h1>image</h1>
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
                <h1>image</h1>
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
                <h1>image</h1>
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
          {/* <div className="job-opening">
            <div className="section2">
              <div className="company-logo">
                <h1>image</h1>
              </div>
              <div className="company-details">
                <h3 className="name">company name</h3>
                <div className="location">
                  <i className="fa-solid fa-location-dot"></i>
                  <p>Chicago, Michigan</p>
                </div>
                <div className="time">
                  <i className="fa-solid fa-bag-shopping"></i>
                  <p>2.00pm</p>
                </div>
                <div className="verify">
                  <i className="fa-solid fa-check"></i>
                  <p>Fixed price : $1200-$2000</p>
                </div>
                <p className="rating">4.9</p>
                <div className="job-list button">
                  <button>apply now</button>
                </div>
              </div>
            </div>
            <div className="section2">
              <div className="company-logo">
                <h1>image</h1>
              </div>
              <div className="company-details">
                <h3 className="name">company name</h3>
                <div className="location">
                  <i className="fa-solid fa-location-dot"></i>
                  <p>Chicago, Michigan</p>
                </div>
                <div className="time">
                  <i className="fa-solid fa-bag-shopping"></i>
                  <p>6.00 </p>
                </div>
                <div className="verify">
                  <i className="fa-solid fa-check"></i>
                  <p>Fixed price : $1200-$2000</p>
                </div>
                <p className="rating">4.9</p>
                <div className="company-list button">
                  <button>apply now</button>
                </div>
              </div>
            </div>
          </div>
          <div className="btn">
            <button>broswer more jobs</button>
          </div> */}
        </div>
    </>
  )
}

export  {Offers}
