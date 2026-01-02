import React from "react";
import "./Blog.css";

const Blog = () => {
  return (
    <>
      <div className="blog-section">
        <h1>some blogs</h1>
        <p>
          It's easy. Simply post a job you need completed and receive
          competitive bids from freelancers within minutes
        </p>
        <div className="blogs">
          <div className="blog1 same">
            <div className="image">
              <img src="/serviesphoto/cooking.avif" alt="" />
            </div>
            <div className="date">
              <p>date</p>
            </div>
            <div className="some-content">
              <h2>some contant about the blog</h2>
            </div>
          </div>
          <div className="blog2 same">
            <div className="image">
              <img src="/serviesphoto/hireemployee.avif" alt="" />
            </div>
            <div className="date">
              <p>date</p>
            </div>
            <div className="some-content">
              <h2>some contant about the blog</h2>
            </div>
          </div>
          <div className="blog3 same">
            <div className="image">
              <img src="/ReferanceLogos/serviveslogo.jpg" alt="" />
            </div>
            <div className="date">
              <p>date</p>
            </div>
            <div className="some-content">
              <h2>some contant about the blog</h2>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export { Blog };
