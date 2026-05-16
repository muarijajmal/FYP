import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import {
  ArrowLeft,
  Filter,
  ShoppingBag,
  ChevronRight,
  Search,
  LayoutGrid,
  List,
} from "lucide-react";
import { categories, products } from "../CategoryProductsPage/marketData";
import { useCart } from "../../Contexts/CartContext";
import "./CategoryProductsPage.css";
import { ProductCard } from "../../../Components/MarketplaceComponents/ProductCard/ProductCard";

const CategoryProductsPage = () => {
  const { categoryId } = useParams();
  const [category, setCategory] = useState(null);
  const [categoryProducts, setCategoryProducts] = useState([]);
  const [viewMode, setViewMode] = useState("grid");
  const [searchQuery, setSearchQuery] = useState("");

  const { cart, addToCart } = useCart();
  const [wishlist, setWishlist] = useState([]);

  useEffect(() => {
    const foundCategory = categories.find((c) => c.id === categoryId);
    if (foundCategory) {
      setCategory(foundCategory);
      const filtered = products.filter((p) => p.category === categoryId);
      setCategoryProducts(filtered);
    }
  }, [categoryId]);

  const toggleWishlist = (productId) => {
    setWishlist((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId],
    );
  };

  const isInCart = (productId) => cart.some((item) => item.id === productId);

  const filteredItems = categoryProducts.filter(
    (p) =>
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.seller.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  if (!category) {
    return (
      <div className="category-not-found">
        <h2>Category Not Found</h2>
        <Link to="/market/markethomepage" className="back-btn">
          Return to Marketplace
        </Link>
      </div>
    );
  }

  return (
    <div className="category-products-page">
      {/* Dynamic Category Hero */}
      <section
        className="category-hero"
        style={{
          backgroundImage: `linear-gradient(rgba(15, 23, 42, 0.7), rgba(15, 23, 42, 0.9)), url(${category.banner})`,
        }}
      >
        <div className="category-container">
          <nav className="breadcrumb-nav">
            <Link to="/market/markethomepage">Marketplace</Link>
            <ChevronRight size={14} />
            <span>{category.name}</span>
          </nav>

          <div className="hero-content animate-up">
            <div className="cat-icon-lg">
              <category.icon size={48} />
            </div>
            <h1>{category.name}</h1>
            <p>{category.description}</p>
            <div className="cat-stats">
              <div className="stat-pill">
                <strong>{category.productCount}+</strong> Handpicked Items
              </div>
              <div className="stat-pill">
                <strong>Verified</strong> Artisan Network
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Toolbar */}
      <section className="category-toolbar-section">
        <div className="category-container">
          <div className="toolbar-flex">
            <div className="toolbar-left">
              <div className="search-pill">
                <Search size={18} />
                <input
                  type="text"
                  placeholder={`Search in ${category.name}...`}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>

            <div className="toolbar-right">
              <div className="view-toggle">
                <button
                  className={viewMode === "grid" ? "active" : ""}
                  onClick={() => setViewMode("grid")}
                >
                  <LayoutGrid size={18} />
                </button>
                <button
                  className={viewMode === "list" ? "active" : ""}
                  onClick={() => setViewMode("list")}
                >
                  <List size={18} />
                </button>
              </div>

              <button className="filter-trigger-btn">
                <Filter size={18} />
                <span>Filters</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Grid */}
      <section className="category-results">
        <div className="category-container">
          <div className="results-header">
            <h3>
              Showing <span>{filteredItems.length}</span> Results
            </h3>
          </div>

          <div className={`products-${viewMode}-layout`}>
            {filteredItems.map((product) => (
              <div key={product.id} className="product-wrapper-deep fade-in">
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={addToCart}
                  onToggleWishlist={toggleWishlist}
                  isInCart={isInCart(product.id)}
                  isInWishlist={wishlist.includes(product.id)}
                />
              </div>
            ))}
          </div>

          {filteredItems.length === 0 && (
            <div className="no-results-state">
              <ShoppingBag size={80} strokeWidth={1} />
              <h4>No matches found in {category.name}</h4>
              <p>
                Try adjusting your search query or looking in another category.
              </p>
              <button
                onClick={() => setSearchQuery("")}
                className="reset-view-btn"
              >
                Clear Search
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export { CategoryProductsPage };
