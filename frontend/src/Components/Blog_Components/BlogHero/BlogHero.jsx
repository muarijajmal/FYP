import React from "react";
import "./BlogHero.css"

const BlogHero = () => {
  return (
    <>
      <header className="blog-hero">
        <div className="container">
          <div className="hero-content">
            <h1>Our Blog</h1>
            <p>
              Insights, tips, and news about cleaning services and
              entrepreneurship
            </p>
          </div>
        </div>
      </header>
    </>
  );
};

export { BlogHero };
