import React from "react";
import { BlogCard } from "./BlogCard";


const BlogGrid = ({ blogs, categories }) => {
  return (
    <>
      <section className="blog-grid">
        <div className="container">
          <div className="grid">
            {blogs.map((blog) => (
              <BlogCard key={blog.id} blog={blog} categories={categories} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export { BlogGrid };
