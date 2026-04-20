import React from "react";
import { Link } from "react-router";
import "./CategoryCard.css";

const CategoryCard = ({ category }) => {
  const Icon = category.icon;

  // Map color to gradient class directly
  const gradientMap = {
    "from-blue-400 to-blue-500": "category-card-from-blue-400-to-blue-500",
    "from-orange-400 to-orange-500":
      "category-card-from-orange-400-to-orange-500",
    "from-purple-400 to-purple-500":
      "category-card-from-purple-400-to-purple-500",
    "from-pink-400 to-pink-500": "category-card-from-pink-400-to-pink-500",
    "from-green-400 to-green-500": "category-card-from-green-400-to-green-500",
    "from-red-400 to-red-500": "category-card-from-red-400-to-red-500",
    "from-teal-400 to-teal-500": "category-card-from-teal-400-to-teal-500",
    "from-indigo-400 to-indigo-500":
      "category-card-from-indigo-400-to-indigo-500",
  };

  return (
    <Link
      to={`/marketplace?category=${category.id}`}
      className="category-card-link"
    >
      <article className={`category-card ${gradientMap[category.color]}`}>
        <div className="category-card-content">
          <div className="icon-wrapper">
            <Icon className="category-icon" />
          </div>
          <div className="category-text">
            <h3 className="category-name">{category.name}</h3>
            <p className="category-count">{category.productCount} products</p>
          </div>
        </div>
      </article>
    </Link>
  );
};

export { CategoryCard };
