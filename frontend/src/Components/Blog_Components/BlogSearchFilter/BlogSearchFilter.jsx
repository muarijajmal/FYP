import React from "react";
import { Search } from "lucide-react";
import "./BlogSearchFilter.css"

const BlogSearchFilter = ({
  searchQuery,
  setSearchQuery,
  categories,
  selectedCategory,
  setSelectedCategory,
}) => {
  return (
    <>
      <section className="blog-filter">
        <div className="container">
          <div className="search-box">
            <Search className="search-icon" />
            <input
              type="text"
              placeholder="Search articles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="categories">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={
                  selectedCategory === category.id
                    ? "category active"
                    : "category"
                }
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export { BlogSearchFilter };
