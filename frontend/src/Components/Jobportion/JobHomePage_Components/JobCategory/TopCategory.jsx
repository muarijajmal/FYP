import React from "react";
import { useNavigate, Link } from "react-router-dom";
import "./TopCategory.css";
import {
  Sparkles,
  Utensils,
  Shirt,
  Baby,
  UserCheck,
  Bug,
  ChevronRight,
} from "lucide-react";

const TopCategory = () => {
  const navigate = useNavigate();
  const categories = [
    {
      id: 1,
      name: "Cleaning",
      icon: <Sparkles size={32} />,
      img: "/imges/cat1.avif",
      jobs: "420+ Jobs",
    },
    {
      id: 2,
      name: "Cooking",
      icon: <Utensils size={32} />,
      img: "/imges/cat2.avif",
      jobs: "180+ Jobs",
    },
    {
      id: 3,
      name: "Laundry",
      icon: <Shirt size={32} />,
      img: "/imges/cat3.avif",
      jobs: "95+ Jobs",
    },
    {
      id: 4,
      name: "Child Care",
      icon: <Baby size={32} />,
      img: "/imges/cat5.avif",
      jobs: "310+ Jobs",
    },
    {
      id: 5,
      name: "Elder Care",
      icon: <UserCheck size={32} />,
      img: "/imges/cat4.avif",
      jobs: "150+ Jobs",
    },
    {
      id: 6,
      name: "Pest Control",
      icon: <Bug size={32} />,
      img: "/imges/cat6.avif",
      jobs: "60+ Jobs",
    },
  ];

  return (
    <section className="top-category-section">
      <div className="section-container">
        <header className="category-header">
          <div className="title-box">
            <h2>High-Yield Categories</h2>
            <p>
              Focus your expertise in the most sought-after domains within the
              EliteHome ecosystem.
            </p>
          </div>
          <button
            className="browse-all"
            onClick={() => navigate("/jobs/jobcategories")}
          >
            Comprehensive View <ChevronRight size={16} />
          </button>
        </header>

        <div className="category-grid">
          {categories.map((cat) => (
            <Link
              to={`/jobs/jobcategories`}
              key={cat.id}
              className="category-card"
            >
              <div className="card-image">
                <img src={cat.img} alt={cat.name} />
                <div className="icon-overlay">{cat.icon}</div>
              </div>

              <div className="card-content">
                <h3>{cat.name}</h3>
                <span className="jobs-count">{cat.jobs}</span>
              </div>

              <div className="hover-arrow">
                <ChevronRight size={20} />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export { TopCategory };
