import React from "react";
import { Link } from "react-router-dom";
import "./RelatedPosts.css"

const RelatedPosts = ({posts}) => {
  return (
    <>
      <section className="related-posts">
        <div className="related-container">
          <h2>Related Articles</h2>

          <div className="related-grid">
            {posts.map((post) => (
              <Link
                key={post.id}
                to={`/blog/${post.id}`}
                className="related-card"
              >
                <img src={post.image} alt={post.title} />

                <h3>{post.title}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export { RelatedPosts };
