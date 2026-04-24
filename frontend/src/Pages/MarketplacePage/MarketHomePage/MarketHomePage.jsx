import React, { useEffect } from "react";
import { useState } from "react";
import {
  Search,
  Home,
  Utensils,
  Palette,
  Sparkles,
  Watch,
  Gift,
  MapPin,
  Package,
  ArrowRight,
  TrendingUp,
  Clock,
  Zap,
} from "lucide-react";
import { Link, useSearchParams } from "react-router";
import { CategoryCard } from "../../../Components/MarketplaceComponents/CategoryCard/CategoryCard";
import { ProductCard } from "../../../Components/MarketplaceComponents/ProductCard/ProductCard";
import { FeaturedProductCard } from "../../../Components/MarketplaceComponents/FeaturedProductCard/FeaturedProductCard";
import { FilterBar } from "../../../Components/MarketplaceComponents/FilterBar/FilterBar";
import "./MarketHomePage.css";

const MarketHomePage = () => {
  const [searchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState(
    searchParams.get("search") || "",
  );
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [filters, setFilters] = useState({
    category: searchParams.get("category") || "all",
    priceRange: [0, 100000],
    rating: 0,
    location: "all",
    deliveryOption: "all",
    sortBy: "popular",
  });

  useEffect(() => {
    const categoryParam = searchParams.get("category");
    const filterParam = searchParams.get("filter");

    if (categoryParam) {
      setSelectedCategory(categoryParam);
      setFilters((prev) => ({ ...prev, category: categoryParam }));
      setActiveFilter("");
    }

    if (filterParam) {
      setActiveFilter(filterParam);
      setSelectedCategory("all");
      setFilters((prev) => ({ ...prev, category: "all" }));
    }
  }, [searchParams]);

  const categories = [
    {
      id: "home-decor",
      name: "Home Decor",
      icon: Home,
      productCount: 245,
      color: "from-blue-400 to-blue-500",
    },
    {
      id: "food-treats",
      name: "Food & Treats",
      icon: Utensils,
      productCount: 189,
      color: "from-orange-400 to-orange-500",
    },
    {
      id: "art-crafts",
      name: "Art & Crafts",
      icon: Palette,
      productCount: 312,
      color: "from-purple-400 to-purple-500",
    },
    {
      id: "beauty-wellness",
      name: "Beauty & Wellness",
      icon: Sparkles,
      productCount: 156,
      color: "from-pink-400 to-pink-500",
    },
    {
      id: "accessories",
      name: "Accessories",
      icon: Watch,
      productCount: 278,
      color: "from-green-400 to-green-500",
    },
    {
      id: "handmade-gifts",
      name: "Handmade Gifts",
      icon: Gift,
      productCount: 198,
      color: "from-red-400 to-red-500",
    },
    {
      id: "local-products",
      name: "Local Products",
      icon: MapPin,
      productCount: 234,
      color: "from-teal-400 to-teal-500",
    },
    {
      id: "custom-products",
      name: "Custom Products",
      icon: Package,
      productCount: 167,
      color: "from-indigo-400 to-indigo-500",
    },
  ];

  const products = [
    {
      id: 1,
      name: "Handmade Ceramic Vase with Traditional Design",
      seller: "Sarah's Pottery Studio",
      category: "home-decor",
      price: 4500,
      originalPrice: 6000,
      rating: 4.9,
      reviews: 127,
      image:
        "https://images.unsplash.com/photo-1656626277991-0fd06ae52d5c?w=600",
      location: "Lahore",
      deliveryTime: "2-3 days",
      discount: 25,
      featured: true,
      trending: true,
    },
    {
      id: 2,
      name: "Organic Pure Honey Jar Set (3 Pack)",
      seller: "Golden Bee Farm",
      category: "food-treats",
      price: 2800,
      rating: 5.0,
      reviews: 89,
      image:
        "https://images.unsplash.com/photo-1645549826194-1956802d83c2?w=600",
      location: "Islamabad",
      deliveryTime: "1-2 days",
      featured: true,
      newArrival: true,
    },
    {
      id: 3,
      name: "Watercolor Art Print - Mountain Landscape",
      seller: "Emma's Gallery",
      category: "art-crafts",
      price: 3500,
      originalPrice: 4500,
      rating: 4.8,
      reviews: 64,
      image:
        "https://images.unsplash.com/photo-1713813091326-6e455416f31c?w=600",
      location: "Karachi",
      deliveryTime: "3-4 days",
      discount: 22,
      featured: true,
    },
    {
      id: 4,
      name: "Natural Handmade Soap Collection",
      seller: "Pure Soap Co",
      category: "beauty-wellness",
      price: 2200,
      rating: 4.9,
      reviews: 156,
      image:
        "https://images.unsplash.com/photo-1630942047135-0c65700df966?w=600",
      location: "Lahore",
      deliveryTime: "2-3 days",
      featured: true,
      bestSeller: true,
    },
    {
      id: 5,
      name: "Handcrafted Leather Journal & Notebook",
      seller: "Crafted Books",
      category: "accessories",
      price: 3800,
      rating: 4.7,
      reviews: 92,
      image:
        "https://images.unsplash.com/photo-1677064061401-f77f966ff8a1?w=600",
      location: "Rawalpindi",
      deliveryTime: "2-3 days",
      newArrival: true,
    },
    {
      id: 6,
      name: "Macrame Wall Hanging - Boho Style",
      seller: "Knot & Thread",
      category: "home-decor",
      price: 5200,
      originalPrice: 6500,
      rating: 4.9,
      reviews: 143,
      image:
        "https://images.unsplash.com/photo-1632761644913-0da6105863cb?w=600",
      location: "Islamabad",
      deliveryTime: "2-3 days",
      discount: 20,
      trending: true,
    },
    {
      id: 7,
      name: "Homemade Cookies Box - Assorted Flavors",
      seller: "Sweet Treats Bakery",
      category: "food-treats",
      price: 1800,
      rating: 5.0,
      reviews: 201,
      image:
        "https://images.unsplash.com/photo-1612807163379-4e97fdfff061?w=600",
      location: "Lahore",
      deliveryTime: "1 day",
      bestSeller: true,
    },
    {
      id: 8,
      name: "Custom Canvas Tote Bag - Eco Friendly",
      seller: "Eco Bags Studio",
      category: "accessories",
      price: 2500,
      rating: 4.8,
      reviews: 78,
      image: "https://images.unsplash.com/photo-1548863227-3af567fc3b27?w=600",
      location: "Karachi",
      deliveryTime: "3-4 days",
      newArrival: true,
    },
    {
      id: 9,
      name: "Handmade Silver Jewelry Set",
      seller: "Artistic Jewels",
      category: "accessories",
      price: 6500,
      originalPrice: 8500,
      rating: 4.9,
      reviews: 112,
      image:
        "https://images.unsplash.com/photo-1659032882718-3e54e7da86ab?w=600",
      location: "Lahore",
      deliveryTime: "2-3 days",
      discount: 24,
      trending: true,
    },
    {
      id: 10,
      name: "Custom Gift Box with Personalization",
      seller: "Gift Wrapper Pro",
      category: "handmade-gifts",
      price: 3200,
      rating: 4.7,
      reviews: 95,
      image:
        "https://images.unsplash.com/photo-1761110518837-689557b142bf?w=600",
      location: "Islamabad",
      deliveryTime: "2-3 days",
      bestSeller: true,
    },
  ];

  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.seller.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      filters.category === "all" || product.category === filters.category;
    const matchesPrice =
      product.price >= filters.priceRange[0] &&
      product.price <= filters.priceRange[1];
    const matchesRating = product.rating >= filters.rating;

    return matchesSearch && matchesCategory && matchesPrice && matchesRating;
  });

  const sortProducts = (products) => {
    const sorted = [...products];
    switch (filters.sortBy) {
      case "newest":
        return sorted.sort(
          (a, b) => (b.newArrival ? 1 : 0) - (a.newArrival ? 1 : 0),
        );
      case "price-low":
        return sorted.sort((a, b) => a.price - b.price);
      case "price-high":
        return sorted.sort((a, b) => b.price - a.price);
      case "rating":
        return sorted.sort((a, b) => b.rating - a.rating);
      default:
        return sorted.sort((a, b) => b.reviews - a.reviews);
    }
  };

  const sortedProducts = sortProducts(filteredProducts);
  const featuredProducts = products.filter((p) => p.featured);
  const trendingProducts = products.filter((p) => p.trending);
  const newArrivals = products.filter((p) => p.newArrival);
  const bestSellers = products.filter((p) => p.bestSeller);

  const toggleCart = (productId) => {
    setCart((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId],
    );
  };

  const toggleWishlist = (productId) => {
    setWishlist((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId],
    );
  };
  return (
    <>
      <div className="marketplace-container">
        {/* Hero Section */}
        <section className="hero-section">
          <div className="hero-container">
            <div className="hero-content">
              <h1 className="hero-title">HomePro Store Marketplace</h1>
              <p className="hero-description">
                Discover unique handmade products from local entrepreneurs and
                small businesses across Pakistan
              </p>

              {/* Search Bar */}
              <div className="search-container">
                <div className="search-input-wrapper">
                  <Search className="search-icon" />
                  <input
                    type="text"
                    placeholder="Search for products, sellers, or categories..."
                    className="search-input"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                <button className="search-button">Search</button>
              </div>

              {/* Quick Category Shortcuts */}
              <div className="quick-categories">
                {categories.slice(0, 4).map((cat) => (
                  <Link
                    key={cat.id}
                    to={`/marketplace?category=${cat.id}`}
                    className="category-shortcut"
                  >
                    {cat.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Categories Section */}
        <section className="categories-section">
          <div className="categories-container">
            <div className="categories-grid">
              {categories.map((category) => (
                <CategoryCard key={category.id} category={category} />
              ))}
            </div>
          </div>
        </section>

        {/* Filter Bar */}
        <FilterBar
          onFilterChange={setFilters}
          categories={categories.map((c) => ({ id: c.id, name: c.name }))}
        />

        {/* Featured Products Section */}
        {featuredProducts.length > 0 && (
          <section className="featured-section">
            <div className="section-container">
              <div className="section-header">
                <div className="section-title-wrapper">
                  <TrendingUp className="section-icon" />
                  <div>
                    <h2 className="section-title">Featured Products</h2>
                    <p className="section-subtitle">Hand-picked by our team</p>
                  </div>
                </div>
                <Link
                  to="/marketplace?filter=featured"
                  className="view-all-link"
                >
                  View All
                  <ArrowRight className="arrow-icon" />
                </Link>
              </div>
              <div className="products-grid">
                {featuredProducts.map((product) => (
                  <FeaturedProductCard
                    key={product.id}
                    product={product}
                    onAddToCart={toggleCart}
                    onToggleWishlist={toggleWishlist}
                    isInCart={cart.includes(product.id)}
                    isInWishlist={wishlist.includes(product.id)}
                  />
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Trending Products */}
        {trendingProducts.length > 0 && (
          <section className="trending-section">
            <div className="section-container">
              <div className="section-header">
                <div className="section-title-wrapper">
                  <Zap className="section-icon trending-icon" />
                  <div>
                    <h2 className="section-title">Trending Now</h2>
                    <p className="section-subtitle">Most popular this week</p>
                  </div>
                </div>
                <Link
                  to="/marketplace?filter=trending"
                  className="view-all-link"
                >
                  View All
                  <ArrowRight className="arrow-icon" />
                </Link>
              </div>
              <div className="products-grid-3col">
                {trendingProducts.slice(0, 3).map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onAddToCart={toggleCart}
                    onToggleWishlist={toggleWishlist}
                    isInCart={cart.includes(product.id)}
                    isInWishlist={wishlist.includes(product.id)}
                  />
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Best Sellers */}
        {bestSellers.length > 0 && (
          <section className="bestsellers-section">
            <div className="section-container">
              <div className="section-header">
                <div className="section-title-wrapper">
                  <TrendingUp className="section-icon bestseller-icon" />
                  <div>
                    <h2 className="section-title">Best Sellers</h2>
                    <p className="section-subtitle">Top rated by customers</p>
                  </div>
                </div>
                <Link
                  to="/marketplace?filter=bestsellers"
                  className="view-all-link"
                >
                  View All
                  <ArrowRight className="arrow-icon" />
                </Link>
              </div>
              <div className="products-grid-3col">
                {bestSellers.slice(0, 3).map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onAddToCart={toggleCart}
                    onToggleWishlist={toggleWishlist}
                    isInCart={cart.includes(product.id)}
                    isInWishlist={wishlist.includes(product.id)}
                  />
                ))}
              </div>
            </div>
          </section>
        )}

        {/* New Arrivals */}
        {newArrivals.length > 0 && (
          <section className="newarrivals-section">
            <div className="section-container">
              <div className="section-header">
                <div className="section-title-wrapper">
                  <Clock className="section-icon newarrival-icon" />
                  <div>
                    <h2 className="section-title">New Arrivals</h2>
                    <p className="section-subtitle">
                      Fresh products just added
                    </p>
                  </div>
                </div>
                <Link to="/marketplace?filter=new" className="view-all-link">
                  View All
                  <ArrowRight className="arrow-icon" />
                </Link>
              </div>
              <div className="products-grid-3col">
                {newArrivals.slice(0, 3).map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onAddToCart={toggleCart}
                    onToggleWishlist={toggleWishlist}
                    isInCart={cart.includes(product.id)}
                    isInWishlist={wishlist.includes(product.id)}
                  />
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Category Filter Tabs */}
        <section className="filter-tabs-section">
          <div className="filter-tabs-container">
            <div className="filter-tabs-wrapper">
              <button
                onClick={() => {
                  setSelectedCategory("all");
                  setFilters((prev) => ({ ...prev, category: "all" }));
                }}
                className={`filter-tab ${selectedCategory === "all" ? "filter-tab-active" : ""}`}
              >
                All Products
              </button>
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => {
                    setSelectedCategory(category.id);
                    setFilters((prev) => ({ ...prev, category: category.id }));
                  }}
                  className={`filter-tab ${selectedCategory === category.id ? "filter-tab-active" : ""}`}
                >
                  {category.name}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* All Products Grid */}
        <section className="all-products-section">
          <div className="section-container">
            <h2 className="all-products-title">
              All Products ({sortedProducts.length})
            </h2>

            {sortedProducts.length > 0 ? (
              <div className="products-grid-4col">
                {sortedProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onAddToCart={toggleCart}
                    onToggleWishlist={toggleWishlist}
                    isInCart={cart.includes(product.id)}
                    isInWishlist={wishlist.includes(product.id)}
                  />
                ))}
              </div>
            ) : (
              <div className="empty-state">
                <Package className="empty-icon" />
                <h3 className="empty-title">
                  No products found in this category
                </h3>
                <p className="empty-description">
                  Try adjusting your filters or explore other categories
                </p>
                <button
                  onClick={() => {
                    setSelectedCategory("all");
                    setFilters((prev) => ({ ...prev, category: "all" }));
                  }}
                  className="empty-button"
                >
                  View All Products
                </button>
              </div>
            )}
          </div>
        </section>

        {/* Become a Seller CTA */}
        <section className="seller-cta-section">
          <div className="seller-cta-container">
            <div className="seller-cta-content">
              <h2 className="seller-cta-title">Start Selling Your Products</h2>
              <p className="seller-cta-description">
                Join our marketplace and reach thousands of customers looking
                for unique handmade items across Pakistan
              </p>
              <ul className="seller-benefits">
                <li className="benefit-item">
                  <div className="benefit-check">✓</div>
                  Zero commission for first 3 months
                </li>
                <li className="benefit-item">
                  <div className="benefit-check">✓</div>
                  Easy product listing process
                </li>
                <li className="benefit-item">
                  <div className="benefit-check">✓</div>
                  Dedicated seller support
                </li>
              </ul>
            </div>
            <div className="seller-cta-button-wrapper">
              <Link to="/signup?type=seller" className="seller-cta-button">
                Become a Seller Today
              </Link>
            </div>
          </div>
        </section>

        {/* Floating Cart Button */}
        {cart.length > 0 && (
          <Link to="/marketplace/cart" className="floating-cart">
            <Package className="cart-icon" />
            <span className="cart-count">Cart ({cart.length})</span>
          </Link>
        )}
      </div>
    </>
  );
};

export { MarketHomePage };
