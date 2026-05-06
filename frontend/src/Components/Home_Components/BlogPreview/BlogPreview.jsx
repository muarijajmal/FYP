import React from "react";
import { ArrowRight, Clock, User, ChevronRight } from "lucide-react";
import "./BlogPreview.css";
import { Link } from "react-router-dom";

const BlogPreview = () => {
  const blogs = [
    {
      id: 1,
      title: "Molecular Sanitization: The New Standard in Estates",
      description:
        "Deconstructing professional cleaning methods for high-yield results and long-term surface preservation.",
      image:
        "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=400",
      category: "Specialist Intel",
      date: "May 2, 2026",
      author: "Dr. Clean",
    },
    {
      id: 2,
      title: "Architecting a Scalable Cleaning Firm in 2026",
      description:
        "A comprehensive manual on leveraging the EliteHome ecosystem to reach enterprise-tier status.",
      image:
        "https://images.unsplash.com/photo-1556740738-b6a63e27c4df?auto=format&fit=crop&q=80&w=400",
      category: "Entrepreneurship",
      date: "April 28, 2026",
      author: "Sarah J.",
    },
    {
      id: 3,
      title: "Advanced Textile Care: Preserving Luxury Fabrics",
      description:
        "Protocols for delicate fabric management that will set you apart in the bespoke care marketplace.",
      image:
        "https://images.unsplash.com/photo-1582733775068-eb00c293ea2a?auto=format&fit=crop&q=80&w=400",
      category: "Mastery Path",
      date: "April 24, 2026",
      author: "Marcus V.",
    },
  ];

  return (
    <section className="blog-section">
      <div className="section-container">
        <header className="blog-header">
          <div className="title-area">
            <div className="badge">Knowledge Nexus</div>
            <h2>Intelligence Reports</h2>
            <p>Strategic insights for the modern cleaning specialist.</p>
          </div>
          <Link to="/blogs" className="view-all-link">
            Full Archive <ChevronRight size={18} />
          </Link>
        </header>

        <div className="blog-grid">
          {blogs.map((blog) => (
            <article key={blog.id} className="blog-card">
              <Link to={`/blogs`} className="card-link">
                <div className="blog-image">
                  <img src={blog.image} alt={blog.title} />
                  <div className="category-label">{blog.category}</div>
                </div>

                <div className="card-content">
                  <div className="blog-meta">
                    <span className="meta-item">
                      <Clock size={12} /> {blog.date}
                    </span>
                    <span className="meta-item">
                      <User size={12} /> {blog.author}
                    </span>
                  </div>

                  <h3>{blog.title}</h3>
                  <p>{blog.description}</p>

                  <div className="blog-read">
                    <span>Access Insight</span>
                    <ArrowRight size={16} />
                  </div>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export { BlogPreview };
