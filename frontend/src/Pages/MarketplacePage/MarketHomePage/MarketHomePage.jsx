import { useState } from "react";
import {
  Search,
  ShoppingCart,
  Heart,
  Star,
  Filter,
  TrendingUp,
} from "lucide-react";
import { Link } from "react-router";
// import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import "./MarketHomePage.css";

const MarketHomePage = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [cart, setCart] = useState([]);

  const categories = [
    { id: "all", name: "All Products" },
    { id: "home", name: "Home Decor" },
    { id: "food", name: "Food & Treats" },
    { id: "art", name: "Art & Crafts" },
    { id: "beauty", name: "Beauty & Wellness" },
    { id: "accessories", name: "Accessories" },
  ];

  const products = [
    {
      id: 1,
      name: "Handmade Ceramic Vase",
      seller: "Sarah's Pottery",
      category: "home",
      price: 45.0,
      rating: 4.9,
      reviews: 127,
      image:
        "https://images.unsplash.com/photo-1764256060550-6b836e30c463?w=400",
      featured: true,
    },
    {
      id: 2,
      name: "Organic Honey Jar Set",
      seller: "Golden Bee Farm",
      category: "food",
      price: 28.0,
      rating: 5.0,
      reviews: 89,
      image:
        "https://images.unsplash.com/photo-1764256060550-6b836e30c463?w=400",
      featured: true,
    },
    {
      id: 3,
      name: "Watercolor Art Print",
      seller: "Emma's Gallery",
      category: "art",
      price: 35.0,
      rating: 4.8,
      reviews: 64,
      image:
        "https://images.unsplash.com/photo-1764256060550-6b836e30c463?w=400",
      featured: false,
    },
    {
      id: 4,
      name: "Natural Soap Collection",
      seller: "Pure Soap Co",
      category: "beauty",
      price: 22.0,
      rating: 4.9,
      reviews: 156,
      image:
        "https://images.unsplash.com/photo-1764256060550-6b836e30c463?w=400",
      featured: true,
    },
    {
      id: 5,
      name: "Leather Journal",
      seller: "Crafted Books",
      category: "accessories",
      price: 38.0,
      rating: 4.7,
      reviews: 92,
      image:
        "https://images.unsplash.com/photo-1764256060550-6b836e30c463?w=400",
      featured: false,
    },
    {
      id: 6,
      name: "Macrame Wall Hanging",
      seller: "Knot & Thread",
      category: "home",
      price: 52.0,
      rating: 4.9,
      reviews: 143,
      image:
        "https://images.unsplash.com/photo-1764256060550-6b836e30c463?w=400",
      featured: false,
    },
    {
      id: 7,
      name: "Homemade Cookies Box",
      seller: "Sweet Treats Bakery",
      category: "food",
      price: 18.0,
      rating: 5.0,
      reviews: 201,
      image:
        "https://images.unsplash.com/photo-1764256060550-6b836e30c463?w=400",
      featured: true,
    },
    {
      id: 8,
      name: "Custom Canvas Tote",
      seller: "Eco Bags Studio",
      category: "accessories",
      price: 25.0,
      rating: 4.8,
      reviews: 78,
      image:
        "https://images.unsplash.com/photo-1764256060550-6b836e30c463?w=400",
      featured: false,
    },
  ];

  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.seller.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      selectedCategory === "all" || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const toggleCart = (productId) => {
    setCart((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId],
    );
  };

  return (
    <div className="marketplace">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-container">
          <div className="hero-content">
            <h1 className="hero-title">Marketplace</h1>
            <p className="hero-subtitle">
              Discover unique handmade products from local entrepreneurs and
              small businesses
            </p>
          </div>
        </div>
      </section>

      {/* Search & Filter */}
      <section className="search-section">
        <div className="search-container">
          <div className="search-controls">
            <div className="search-input-wrapper">
              <Search className="search-icon" />
              <input
                type="text"
                placeholder="Search products or sellers..."
                className="search-input"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <button className="filter-button">
              <Filter className="filter-icon" />
              Filter
            </button>
            <button className="cart-button">
              <ShoppingCart className="cart-icon" />
              Cart ({cart.length})
            </button>
          </div>

          {/* Categories */}
          <div className="categories-wrapper">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`category-button ${
                  selectedCategory === category.id
                    ? "category-button-active"
                    : ""
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="featured-section">
        <div className="featured-container">
          <div className="section-header">
            <TrendingUp className="section-icon" />
            <h2 className="section-title">Featured Products</h2>
          </div>
          <div className="product-grid">
            {products
              .filter((p) => p.featured)
              .map((product) => (
                <Link
                  key={product.id}
                  to={`/marketplace/${product.id}`}
                  className="product-card"
                >
                  <div className="product-image-wrapper">
                    <div className="product-image-container">
                      {/* <ImageWithFallback
                        src={product.image}
                        alt={product.name}
                        className="product-image"
                      /> */}
                    </div>
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                      }}
                      className="wishlist-button"
                    >
                      <Heart className="wishlist-icon" />
                    </button>
                    <div className="featured-badge">Featured</div>
                  </div>
                  <div className="product-info">
                    <h3 className="product-name">{product.name}</h3>
                    <p className="product-seller">{product.seller}</p>
                    <div className="rating-wrapper">
                      <Star className="star-icon" />
                      <span className="rating-value">{product.rating}</span>
                      <span className="review-count">({product.reviews})</span>
                    </div>
                    <div className="product-footer">
                      <span className="product-price">
                        ${product.price.toFixed(2)}
                      </span>
                      <button
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          toggleCart(product.id);
                        }}
                        className={`add-to-cart-button ${
                          cart.includes(product.id)
                            ? "add-to-cart-button-active"
                            : ""
                        }`}
                      >
                        <ShoppingCart className="cart-icon-small" />
                      </button>
                    </div>
                  </div>
                </Link>
              ))}
          </div>
        </div>
      </section>

      {/* All Products */}
      <section className="all-products-section">
        <div className="all-products-container">
          <div className="all-products-header">
            <h2 className="all-products-title">
              All Products ({filteredProducts.length})
            </h2>
            <select className="sort-select">
              <option>Most Popular</option>
              <option>Newest First</option>
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
              <option>Highest Rated</option>
            </select>
          </div>

          <div className="product-grid">
            {filteredProducts.map((product) => (
              <Link
                key={product.id}
                to={`/marketplace/${product.id}`}
                className="product-card"
              >
                <div className="product-image-wrapper">
                  <div className="product-image-container">
                    {/* <ImageWithFallback
                      src={product.image}
                      alt={product.name}
                      className="product-image"
                    /> */}
                  </div>
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                    }}
                    className="wishlist-button"
                  >
                    <Heart className="wishlist-icon"  />
                  </button>
                </div>
                <div className="product-info">
                  <h3 className="product-name">{product.name}</h3>
                  <p className="product-seller">{product.seller}</p>
                  <div className="rating-wrapper">
                    <Star className="star-icon" />
                    <span className="rating-value">{product.rating}</span>
                    <span className="review-count">({product.reviews})</span>
                  </div>
                  <div className="product-footer">
                    <span className="product-price">
                      ${product.price.toFixed(2)}
                    </span>
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        toggleCart(product.id);
                      }}
                      className={`add-to-cart-button ${
                        cart.includes(product.id)
                          ? "add-to-cart-button-active"
                          : ""
                      }`}
                    >
                      <ShoppingCart className="cart-icon-small" />
                    </button>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Become a Seller CTA */}
      <section className="cta-section">
        <div className="cta-container">
          <h2 className="cta-title">Start Selling Your Products</h2>
          <p className="cta-description">
            Join our marketplace and reach thousands of customers looking for
            unique handmade items
          </p>
          <Link to="/become-a-seller" className="cta-button">
            Become a Seller
          </Link>
        </div>
      </section>
    </div>
  );
};

export { MarketHomePage };
