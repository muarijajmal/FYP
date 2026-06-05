import React from "react";
import "./BlogPreview.css";
import { Link } from "react-router-dom";

const BlogPreview = () => {
  return (
    <section className="blog-preview-section">
      <div className="blog-preview-container">
        <div className="blog-preview-header">
          <div className="blog-header-content">
            <h2 className="blog-preview-title">Tips & Guides</h2>
            <p className="blog-preview-subtitle">
              Easy tips to help you work better and find good jobs.
            </p>
          </div>
          <Link to="/pages/blogs" className="view-all-btn">
            See All
          </Link>
        </div>

        <div className="blog-grid">
          {[
            {
              id: 1,
              title: "Become a Better Helper",
              excerpt: "Simple ways to be more professional and get trusted.",
              img: "/imges/blogp1.avif",
            },
            {
              id: 2,
              title: "Clean Any Home Easily",
              excerpt: "How to clean marble, silk, and expensive items safely.",
              img: "/imges/blogp2.avif",
            },
            {
              id: 3,
              title: "Get Your Dream Job",
              excerpt: "Make a CV that helps you get hired by good families.",
              img: "/imges/blogp3.avif",
            },
          ].map((post) => (
            <div key={post.id} className="blog-card">
              <div className="blog-img-box">
                <img src={post.img} alt={post.title} />
              </div>
              <div className="blog-body">
                <h3 className="blog-card-title">{post.title}</h3>
                <p className="blog-card-excerpt">{post.excerpt}</p>
                <Link to="/pages/blogs" className="read-more">
                  Read More
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export { BlogPreview };
