import React from "react";
import { BlogCard } from "../BlogCard/BlogCard";
import "./BlogGrid.css"


const BlogGrid = ({ blogs, categories }) => {
  return (
    <>
      <section className="blog-grid">
       
          <div className="grid">
            {blogs.map((blog) => (
              <BlogCard key={blog.id} blog={blog} categories={categories} />
            ))}
          </div>
      
      </section>
    </>
  );
};

export { BlogGrid };
