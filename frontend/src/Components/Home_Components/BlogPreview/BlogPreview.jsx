import React from "react";
import "./BlogPreview.css";
import { Link } from "react-router-dom";

const BlogPreview = () => {
  return (
    <section className="blog-preview-section">
      <div className="blog-preview-container">
        <div className="blog-preview-header">
          <div className="blog-header-content">
            <h2 className="blog-preview-title">Elite Insights</h2>
            <p className="blog-preview-subtitle">
              Expert knowledge on high-end household management and career
              growth.
            </p>
          </div>
          <Link to="/pages/blogs" className="view-all-btn">
            Explore All Articles
          </Link>
        </div>

        <div className="blog-grid">
          {[
            {
              id: 1,
              title: "The Art of Modern Butlering",
              excerpt:
                "How traditional roles are evolving in the 21st century smart homes.",
              img: "https://images.unsplash.com/photo-1544911845-1f34a3eb46b1?auto=format&fit=crop&q=80&w=800",
            },
            {
              id: 2,
              title: "Molecular Cleaning Secrets",
              excerpt:
                "Maintaining high-end materials like marble and silk with expert precision.",
              img: "https://images.unsplash.com/photo-1563453392212-326f5e854473?auto=format&fit=crop&q=80&w=800",
            },
            {
              id: 3,
              title: "Building Your Elite CV",
              excerpt:
                "Transform your experience into a compelling narrative for distinguish households.",
              img: "https://images.unsplash.com/photo-1512486130939-2c4f79935e4f?auto=format&fit=crop&q=80&w=800",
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
                  Read Article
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
