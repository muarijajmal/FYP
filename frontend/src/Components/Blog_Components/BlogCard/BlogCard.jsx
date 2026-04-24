import React from "react";
import { Calendar, User, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import "./BlogCard.css";

const BlogCard = ({ blog, categories }) => {
  const categoryName = categories.find((c) => c.id === blog.category)?.name;

  return (
    <>
      <article className="blog-card">
        <Link to={`/blog/${blog.id}`} className="blog-link">
          <figure className="blog-image">
            <img src={blog.image} alt={blog.title} />
          </figure>

          <div className="blog-content">
            <div className="blog-meta-top">
              <span className="blog-category">{categoryName}</span>

              <span className="blog-time">•{blog.readTime}</span>
            </div>

            <h3>{blog.title}</h3>

            <p>{blog.excerpt}</p>

            <div className="blog-meta">
              <span>
                <User size={16} /> {blog.author}
              </span>

              <span>
                <Calendar size={16} /> {blog.date}
              </span>
            </div>

            <div className="read-more">
              Read More
              <ArrowRight size={16} />
            </div>
          </div>
        </Link>
      </article>
    </>
  );
};

export { BlogCard };
