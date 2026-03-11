import React from "react";
import { Link } from "react-router-dom";
import "./BlogSidebar.css"

const BlogSidebar = ({ blogs, categories }) => {
  return (
    <>
      <aside className="blog-sidebar">
        {/* Recent Posts */}
        <div className="sidebar-section">
          <h3>Recent Posts</h3>

          {blogs.slice(0, 4).map((post) => (
            <Link key={post.id} to={`/blog/${post.id}`} className="recent-post">
              <img src={post.image} alt={post.title} />
              <span>{post.title}</span>
            </Link>
          ))}
        </div>

        {/* Categories */}

        <div className="sidebar-section">
          <h3>Categories</h3>

          <ul>
            {categories.map((cat) => (
              <li key={cat.id}>{cat.name}</li>
            ))}
          </ul>
        </div>
      </aside>
    </>
  );
};

export { BlogSidebar };
