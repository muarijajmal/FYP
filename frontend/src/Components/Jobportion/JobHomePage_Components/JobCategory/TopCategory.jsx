import React from "react";
import { useNavigate, Link } from "react-router-dom";
import "./TopCategory.css";
import { Sparkles, Utensils, Shirt, Baby, UserCheck, Bug, ChevronRight } from "lucide-react";

const TopCategory = () => {
  const navigate = useNavigate();
  const categories = [
    {
      id: 1,
      name: "Molecular Cleaning",
      icon: <Sparkles size={32} />,
      img: "https://images.unsplash.com/photo-1581578731522-5b8edb6ea6a2?auto=format&fit=crop&q=80&w=400",
      jobs: "420+ Openings"
    },
    {
      id: 2,
      name: "Culinary Arts",
      icon: <Utensils size={32} />,
      img: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=400",
      jobs: "180+ Openings"
    },
    {
      id: 3,
      name: "Fabric Care",
      icon: <Shirt size={32} />,
      img: "https://images.unsplash.com/photo-1582733775068-eb00c293ea2a?auto=format&fit=crop&q=80&w=400",
      jobs: "95+ Openings"
    },
    {
      id: 4,
      name: "Child Development",
      icon: <Baby size={32} />,
      img: "https://images.unsplash.com/photo-1544126592-807daa2b567b?auto=format&fit=crop&q=80&w=400",
      jobs: "310+ Openings"
    },
    {
      id: 5,
      name: "Elder Concierge",
      icon: <UserCheck size={32} />,
      img: "https://images.unsplash.com/photo-1581579438747-1dc8d17bbce4?auto=format&fit=crop&q=80&w=400",
      jobs: "150+ Openings"
    },
    {
      id: 6,
      name: "Eco-Sanitization",
      icon: <Bug size={32} />,
      img: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=400",
      jobs: "60+ Openings"
    },
  ];

  return (
    <section className="top-category-section">
      <div className="section-container">
        <header className="category-header">
          <div className="title-box">
             <h2>High-Yield Categories</h2>
             <p>Focus your expertise in the most sought-after domains within the EliteHome ecosystem.</p>
          </div>
          <button className="browse-all" onClick={() => navigate("/jobs/jobcategories")}>
            Comprehensive View <ChevronRight size={16} />
          </button>
        </header>

        <div className="category-grid">
          {categories.map((cat) => (
            <Link to={`/jobs/jobs/category/${cat.id}`} key={cat.id} className="category-card">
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
