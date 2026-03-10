import React from "react";
import { ArrowRight } from "lucide-react";
import "./BlogPreview.css"
import { Link } from "react-router-dom";
const BlogPreview = () => {
  const blogs = [
    {
      id: 1,
      title: "10 Essential Cleaning Tips for a Spotless Home",
      description:
        "Discover professional cleaning secrets that will transform your home into a pristine sanctuary.",
      image:
        "https://images.unsplash.com/photo-1581578949510-fa7315c4c350?w=600",
    },
    {
      id: 2,
      title: "Starting Your Own Cleaning Business",
      description:
        "Everything you need to know about launching a successful cleaning service business.",
      image:
        "https://images.unsplash.com/photo-1581578949510-fa7315c4c350?w=600",
    },
    {
      id: 3,
      title: "Eco-Friendly Cleaning: Better for You and the Planet",
      description:
        "Learn how to clean effectively using environmentally friendly products and methods.",
      image:
        "https://images.unsplash.com/photo-1581578949510-fa7315c4c350?w=600",
    },
  ];

  return (
    <>
      <section className="blog-section">
        <div className="blog-container">
          {/* Header */}
          <header className="blog-header">
            <h2>Latest from Our Blog</h2>
            <p>Tips, insights, and stories from the CleanHub community</p>
          </header>

          {/* Blog Grid */}
          <div className="blog-grid">
            {blogs.map((blog) => (
              <article key={blog.id} className="blog-card">
                <Link to={`/blog/${blog.id}`}>
                  <div className="blog-image">
                    <img src={blog.image} alt={blog.title} />
                  </div>

                  <h3>{blog.title}</h3>

                  <p>{blog.description}</p>

                  <div className="blog-read">
                    Read More
                    <ArrowRight size={16} />
                  </div>
                </Link>
              </article>
            ))}
          </div>

          {/* Button */}
          <div className="blog-button">
            <Link to="/blogs" className="view-blogs">
              View All Blogs
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export { BlogPreview };
