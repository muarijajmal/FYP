import React, { useState } from "react";
import "./Home.css";
import { Link } from "react-router-dom";

const Home = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <>
      <div className="home-container">
        <div className={sidebarOpen ? "overlay" : ""}></div>
        <div className="job-navbar-container">
          <div className="logo">
            <h1>helping devs</h1>
          </div>
          <div className="pages">
            <Link href="">Home</Link>
            <Link href="">Candidate</Link>
            <Link href="">Employee</Link>
          </div>
          <div className="signup-section">
            <div className="btn">
              <button>post a job</button>
            </div>
            <div className="signup">
              <i className="fa-regular fa-user"></i>
              <Link href="">signup</Link>
            </div>
            <div className="login">
              <i className="fa-solid fa-lock"></i>
              <a href="">login</a>
            </div>
          </div>
          <div className="menu" onClick={() => setSidebarOpen(true)}>
            <i className="fa-solid fa-list"></i>
          </div>
        </div>
        <div className={`sidebar ${sidebarOpen ? "sidebar-open" : ""} `}>
          <div className="close-btn" onClick={() => setSidebarOpen(false)}>
            <i className="fa-solid fa-x"></i>
          </div>

          <div className="sidebar-pages">
            <Link href="">Home</Link>
            <Link href="">Candidate</Link>
            <Link href="">Employee</Link>
          </div>
          <div className="sidebar-signup-section">
            <div className="btn">
              <button>post a job</button>
            </div>
            <div className="signup">
              <i className="fa-regular fa-user"></i>
              <Link href="">signup</Link>
            </div>
            <div className="login">
              <i className="fa-solid fa-lock"></i>
              <a href="">login</a>
            </div>
          </div>
        </div>
        <div className="hero-section">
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
        <div className="category-section">
          <h1>top Trending Categories</h1>
          <p>
            A better career is out there. We'll help you find it. We're your
            first step to becoming everything you want to be.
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
        <div className="empolyee-section">
          <div className="left-empside">
            <h1>hire an employee</h1>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Officia,
              dicta! Sit at facilis sunt autem expedita voluptates quo adipisci
              et nisi laboriosam. Debitis quidem rerum hic accusantium, cum
              molestiae labore.
            </p>
            <button>sign up as a customer</button>
          </div>
          <div className="right-empside">
            <img src="/serviesphoto/jobhomepage.avif" alt="here is a image" />
          </div>
        </div>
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
        <div className="working-section">
          {/* <div className="video">
            <h1>Hire experts freelancers today for any job, any time.</h1>
            <p>how it works</p>
             yaha per aik video add karni ha 
          </div> */}
          <div className="working-content">
            <h1>how it works</h1>
            <p>
              It's easy. Simply post a job you need completed and receive
              competitive bids from freelancers within minutes
            </p>
            <div className="guide">
              <div className="guide1">
                <i className="fa-regular fa-user"></i>
                <p>sign up</p>
              </div>
              <div className="guide1">
                <i className="fa-solid fa-gavel"></i>
                <p>post a job</p>
              </div>
              <div className="guide1">
                <i className="fa-regular fa-thumbs-up"></i>
                <p>hire a expert</p>
              </div>
            </div>
          </div>
        </div>
        <div className="blog-section">
          <h1>some blogs</h1>
          <p>
            It's easy. Simply post a job you need completed and receive
            competitive bids from freelancers within minutes
          </p>
          <div className="blogs">
            <div className="blog1 same">
              <div className="date">
                <p>date</p>
              </div>
              <div className="some-content">
                <p>some contant about the blog</p>
              </div>
            </div>
            <div className="blog2 same">
              <div className="date">
                <p>date</p>
              </div>
              <div className="some-content">
                <p>some contant about the blog</p>
              </div>
            </div>
            <div className="blog3 same">
              <div className="date">
                <p>date</p>
              </div>
              <div className="some-content">
                <p>some contant about the blog</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export { Home };
