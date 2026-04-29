import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./TopCategory.css";
import { Sparkles, Utensils, Shirt, Baby, UserCheck, Bug } from "lucide-react";

const TopCategory = () => {
  const navigate = useNavigate();
  const categories = [
    {
      id: 1,
      name: "Cleaning",
      icon: <Sparkles size={32} />,
      img: "/serviesphoto/cleaning.avif",
    },
    {
      id: 2,
      name: "Cooking",
      icon: <Utensils size={32} />,
      img: "/serviesphoto/cooking.avif",
    },
    {
      id: 3,
      name: "Laundry",
      icon: <Shirt size={32} />,
      img: "/serviesphoto/laundry.avif",
    },
    {
      id: 4,
      name: "Babysitting",
      icon: <Baby size={32} />,
      img: "/serviesphoto/babysitting.avif",
    },
    {
      id: 5,
      name: "Elder Care",
      icon: <UserCheck size={32} />,
      img: "/serviesphoto/elderlycare.avif",
    },
    {
      id: 6,
      name: "Fumigation",
      icon: <Bug size={32} />,
      img: "/serviesphoto/fumigation.avif",
    },
  ];
  return (
    <>
      <section className="top-category-section">
        <header className="category-header">
          <h2>Top Trending Categories</h2>
          <p>
            A better career is out there. We'll help you find it. Your first
            step to becoming everything you want to be.
          </p>
        </header>

        <div className="category-grid">
          {categories.map((cat) => (
            <Link to="#" key={cat.id} className="category-card">
              <div className="category-overlay">
                <img src={cat.img} alt={cat.name} />
              </div>

              <div className="category-icon">{cat.icon}</div>
              <span className="category-name">{cat.name}</span>
            </Link>
          ))}
        </div>

        <div className="category-btn">
          <button onClick={() => navigate("/jobcategories")}>
            Browse All Categories
          </button>
        </div>
      </section>
    </>
  );
};

export { TopCategory };
