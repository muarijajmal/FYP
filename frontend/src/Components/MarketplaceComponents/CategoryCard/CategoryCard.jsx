import React from "react";
import { Link } from "react-router-dom";
import "./CategoryCard.css";

const CategoryCard = ({ category }) => {
  const Icon = category.icon;

  // Map color to EliteHome themed gradient classes
  const gradientMap = {
    "from-blue-400 to-blue-500": "elite-cat-blue",
    "from-orange-400 to-orange-500": "elite-cat-orange",
    "from-purple-400 to-purple-500": "elite-cat-purple",
    "from-pink-400 to-pink-500": "elite-cat-pink",
    "from-green-400 to-green-500": "elite-cat-green",
    "from-red-400 to-red-500": "elite-cat-red",
    "from-teal-400 to-teal-500": "elite-cat-teal",
    "from-indigo-400 to-indigo-500": "elite-cat-indigo",
  };

  return (
    <Link
      to={`/marketplace/category/${category.id}`}
      className="category-card-link"
    >
      <article className={`elite-category-card ${gradientMap[category.color]}`}>
        <div className="category-card-overlay"></div>
        <div className="category-card-content">
          <div className="icon-wrapper">
            <Icon className="category-icon" size={24} />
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
