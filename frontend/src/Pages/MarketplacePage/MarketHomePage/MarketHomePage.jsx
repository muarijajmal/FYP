import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import z from "zod";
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
  ShoppingBag,
} from "lucide-react";
import { Link, useSearchParams } from "react-router";
import { useCart } from "../../contexts/CartContext";
import { CategoryCard } from "../../../Components/MarketplaceComponents/CategoryCard/CategoryCard";
import { ProductCard } from "../../../Components/MarketplaceComponents/ProductCard/ProductCard";
import { FeaturedProductCard } from "../../../Components/MarketplaceComponents/FeaturedProductCard/FeaturedProductCard";
import { FilterBar } from "../../../Components/MarketplaceComponents/FilterBar/FilterBar";
import "./MarketHomePage.css";
import { categories, products } from "../CategoryProductsPage/marketData";

const searchSchema = z.object({
  query: z.string().max(100, "Search query is too long"),
});

const MarketHomePage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState(
    searchParams.get("search") || "",
  );

  const { register, handleSubmit, setValue } = useForm({
    resolver: zodResolver(searchSchema),
    defaultValues: {
      query: searchParams.get("search") || "",
    },
  });

  const { cart, addToCart } = useCart();
  const [wishlist, setWishlist] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [activeFilter, setActiveFilter] = useState("");
  const [inquiryProduct, setInquiryProduct] = useState(null);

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

  const onSearchSubmit = (data) => {
    setSearchQuery(data.query);
    setSearchParams((prev) => {
      if (data.query) {
        prev.set("search", data.query);
      } else {
        prev.delete("search");
      }
      return prev;
    });
  };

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

  const isInCart = (productId) => cart.some((item) => item.id === productId);

  const toggleWishlist = (productId) => {
    setWishlist((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId],
    );
  };

  return (
    <div className="marketplace-page">
      {/* Hero Section */}
     
      <section className="marketplace-hero">
        <div className="market-container">
          <div className="hero-flex">
            <div className="hero-text animate-up">
              <span className="elite-badge">Elite Home Marketplace</span>
              <h1>
                EliteHome <span className="text-emerald">Boutique</span> Store
              </h1>
              <p>
                Buy unique products from trusted local vendors and independent
                creators across Pakistan..
              </p>

              {/* Advanced Search with React Hook Form & Zod */}
              <form
                onSubmit={handleSubmit(onSearchSubmit)}
                className="elite-search-box"
              >
                <Search className="s-icon" size={20} />
                <input
                  {...register("query")}
                  type="text"
                  placeholder="Hunt for masterpiece decor, organic treats, or custom gifts..."
                />
                <button type="submit" className="elite-search-btn">
                  Find Excellence
                </button>
              </form>

              <div className="hero-shortcuts">
                <span className="sc-lbl">Trending:</span>
                {categories.slice(0, 3).map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => {
                      setValue("query", cat.name);
                      onSearchSubmit({ query: cat.name });
                    }}
                    className="sc-link border-none bg-transparent cursor-pointer"
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Horizontal */}
      <section className="categories-grid-section">
        <div className="market-container">
          <div className="categories-scroller">
            {categories.map((category) => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </div>
        </div>
      </section>

      {/* Filter Component */}
      <FilterBar
        onFilterChange={setFilters}
        categories={categories.map((c) => ({ id: c.id, name: c.name }))}
      />

      {/* Featured Masterpieces */}
      {featuredProducts.length > 0 &&
        selectedCategory === "all" &&
        !searchQuery && (
          <section className="highlights-section standby">
            <div className="market-container">
              <header className="market-section-header">
                <div className="h-left">
                  <TrendingUp size={24} className="text-emerald" />
                  <div>
                    <h2>
                      Artisan <span className="text-emerald">Masterpieces</span>
                    </h2>
                    <p>
                      Curated selections from our most acclaimed partner
                      studios.
                    </p>
                  </div>
                </div>
                <Link to="/market/marketplace?filter=featured" className="elite-link">
                  View Collection <ArrowRight size={16} />
                </Link>
              </header>
              <div className="featured-scroll-grid">
                {featuredProducts.map((product) => (
                  <FeaturedProductCard
                    key={product.id}
                    product={product}
                    onAddToCart={addToCart}
                    onToggleWishlist={toggleWishlist}
                    isInCart={isInCart(product.id)}
                    isInWishlist={wishlist.includes(product.id)}
                  />
                ))}
              </div>
            </div>
          </section>
        )}

      {/* Trending & Bestsellers Row */}
      <section className="market-info-grid">
        <div className="market-container">
          <div className="info-cols">
            <div className="info-col">
              <header className="market-section-header compact">
                <div className="h-left">
                  <Zap size={20} className="text-orange" />
                  <h3>Viral Trends</h3>
                </div>
              </header>
              <div className="vertical-product-list">
                {trendingProducts.slice(0, 3).map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onAddToCart={addToCart}
                    onToggleWishlist={toggleWishlist}
                    isInCart={isInCart(product.id)}
                    isInWishlist={wishlist.includes(product.id)}
                  />
                ))}
              </div>
            </div>

            <div className="info-col">
              <header className="market-section-header compact">
                <div className="h-left">
                  <Sparkles size={20} className="text-emerald" />
                  <h3>Customer Favorites</h3>
                </div>
              </header>
              <div className="vertical-product-list">
                {bestSellers.slice(0, 3).map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onAddToCart={addToCart}
                    onToggleWishlist={toggleWishlist}
                    isInCart={isInCart(product.id)}
                    isInWishlist={wishlist.includes(product.id)}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Grid Section */}
      <section className="main-inventory">
        <div className="market-container">
          <header className="market-section-header">
            <div className="h-left">
              <Package size={24} className="text-emerald" />
              <div>
                <h2>
                  Global <span className="text-emerald">Inventory</span>
                </h2>
                <p>
                  Browse all available products from our verified merchant
                  network.
                </p>
              </div>
            </div>
          </header>

          <div className="inventory-tabs">
            <button
              onClick={() => {
                setSelectedCategory("all");
                setFilters((prev) => ({ ...prev, category: "all" }));
              }}
              className={`i-tab ${selectedCategory === "all" ? "active" : ""}`}
            >
              All Assets
            </button>
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => {
                  setSelectedCategory(category.id);
                  setFilters((prev) => ({ ...prev, category: category.id }));
                }}
                className={`i-tab ${selectedCategory === category.id ? "active" : ""}`}
              >
                {category.name}
              </button>
            ))}
          </div>

          {sortedProducts.length > 0 ? (
            <div className="elite-inventory-grid">
              {sortedProducts.map((product) => (
                <div key={product.id} className="relative group">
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
          ) : (
            <div className="market-empty-state">
              <Package size={64} strokeWidth={1} />
              <h3>Protocol Failure: No items detected</h3>
              <p>
                Re-adjust your filter parameters or search constraints to locate
                products.
              </p>
              <button
                onClick={() => {
                  setSelectedCategory("all");
                  setFilters((prev) => ({ ...prev, category: "all" }));
                  setValue("query", "");
                  onSearchSubmit({ query: "" });
                }}
                className="reset-market-btn"
              >
                Clear Search & Filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Partner CTA */}
      <section className="merchant-cta">
        <div className="market-container">
          <div className="cta-card shadow-lg">
            <div className="cta-text">
              <h2>
                Join the <span className="text-emerald">Elite Merchant</span>{" "}
                Network
              </h2>
              <p>
                Scale your artisan business with our sophisticated logistics and
                high-network customer base.
              </p>
              <div className="cta-pts">
                <span>
                  <CheckCircle size={14} className="text-emerald" /> Zero
                  listing latency
                </span>
                <span>
                  <CheckCircle size={14} className="text-emerald" /> Elite
                  marketing tools
                </span>
                <span>
                  <CheckCircle size={14} className="text-emerald" /> Secured
                  payments
                </span>
              </div>
              <Link to="/signup?type=seller" className="cta-btn">
                Register as Merchant <ArrowRight size={18} />
              </Link>
            </div>
            <div className="cta-img-placeholder">
              <ShoppingBag
                size={120}
                strokeWidth={1}
                className="text-emerald/20"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Floating Tactical Cart */}
      {cart.length > 0 && (
        <Link to="/market/marketplace/cart" className="tactical-cart animate-up">
          <ShoppingBag size={20} />
          <div className="cart-stack">
            <span className="count">{cart.length} ITEMS</span>
            <span className="total">VIEW BAG</span>
          </div>
        </Link>
      )}
    </div>
  );
};

const CheckCircle = ({ size, className }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="3"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
    <polyline points="22 4 12 14.01 9 11.01" />
  </svg>
);

export { MarketHomePage };
