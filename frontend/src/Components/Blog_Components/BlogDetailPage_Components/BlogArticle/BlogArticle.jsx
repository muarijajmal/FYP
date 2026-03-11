import React from "react";
import { Calendar, User, Share2 } from "lucide-react";
import "./BlogArticle.css";

const BlogArticle = ({ blog }) => {
  console.log(blog);
  return (
    <>
      <article className="blog-article">
        <div className="article-container">
          <span className="blog-category">{blog?.category}</span>

          <h1 className="blog-title">{blog?.title}</h1>

          <div className="blog-meta">
            <span>
              <User size={18} /> {blog?.author}
            </span>

            <span>
              <Calendar size={18} /> {blog?.date}
            </span>

            <span>{blog?.readTime}</span>

            <button className="share-btn">
              <Share2 size={18} /> Share
            </button>
          </div>

          <figure className="blog-image">
            <img src={blog?.image} alt={blog?.title} />
          </figure>

          <div
            className="blog-content"
            dangerouslySetInnerHTML={{ __html: blog?.content }}
          />
        </div>
      </article>
    </>
  );
};

export { BlogArticle };
