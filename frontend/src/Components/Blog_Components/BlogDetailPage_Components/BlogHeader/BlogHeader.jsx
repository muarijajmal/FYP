import React from "react";
import { ArrowLeft } from "lucide-react";
import "./BlogHeader.css"
import { Link } from "react-router-dom";

const BlogHeader = () => {
  return (
    <>
      <header className="blog-detail-header">
        <div className="header-container">
          <Link to="/blog" className="back-link">
            <ArrowLeft size={20} />
            Back to Blog
          </Link>
        </div>
      </header>
    </>
  );
};

export { BlogHeader };
