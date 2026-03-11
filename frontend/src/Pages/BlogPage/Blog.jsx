import React, { useState } from "react";
import { BlogHero } from "../../Components/Blog_Components/BlogHero/BlogHero";
import { BlogSearchFilter } from "../../Components/Blog_Components/BlogSearchFilter/BlogSearchFilter";
import { BlogGrid } from "../../Components/Blog_Components/BlogGrid/BlogGrid";

const Blog = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const categories = [
    { id: "all", name: "All Posts" },
    { id: "cleaning-tips", name: "Cleaning Tips" },
    { id: "industry-news", name: "Industry News" },
    { id: "business", name: "Business" },
    { id: "career", name: "Career" },
  ];

  const blogs = [
    {
      id: 1,
      title: "10 Essential Cleaning Tips for a Spotless Home",
      excerpt:
        "Discover professional cleaning secrets that will transform your home into a pristine sanctuary.",
      category: "cleaning-tips",
      author: "Sarah Johnson",
      date: "March 1, 2026",
      image:
        "https://images.unsplash.com/photo-1581578949510-fa7315c4c350?w=600",
      readTime: "5 min read",
    },
    {
      id: 2,
      title: "Starting Your Own Cleaning Business: A Complete Guide",
      excerpt:
        "Everything you need to know about launching and growing a successful cleaning service business.",
      category: "business",
      author: "Mike Chen",
      date: "Feb 28, 2026",
      image:
        "https://images.unsplash.com/photo-1581578949510-fa7315c4c350?w=600",
      readTime: "8 min read",
    },
    {
      id: 3,
      title: "Eco-Friendly Cleaning: Better for You and the Planet",
      excerpt:
        "Learn how to clean effectively using environmentally friendly products and methods.",
      category: "cleaning-tips",
      author: "Emma Wilson",
      date: "Feb 25, 2026",
      image:
        "https://images.unsplash.com/photo-1581578949510-fa7315c4c350?w=600",
      readTime: "6 min read",
    },
    {
      id: 4,
      title: "Career Growth Opportunities in the Cleaning Industry",
      excerpt:
        "Explore the various career paths and advancement opportunities available in professional cleaning.",
      category: "career",
      author: "David Brown",
      date: "Feb 22, 2026",
      image:
        "https://images.unsplash.com/photo-1581578949510-fa7315c4c350?w=600",
      readTime: "7 min read",
    },
    {
      id: 5,
      title: "The Latest Cleaning Technology Trends for 2026",
      excerpt:
        "Stay ahead of the curve with the newest innovations in cleaning equipment and techniques.",
      category: "industry-news",
      author: "Lisa Anderson",
      date: "Feb 20, 2026",
      image:
        "https://images.unsplash.com/photo-1581578949510-fa7315c4c350?w=600",
      readTime: "5 min read",
    },
    {
      id: 6,
      title: "How to Choose the Right Cleaning Service for Your Needs",
      excerpt:
        "A comprehensive guide to selecting the perfect cleaning service for your home or office.",
      category: "cleaning-tips",
      author: "John Smith",
      date: "Feb 18, 2026",
      image:
        "https://images.unsplash.com/photo-1581578949510-fa7315c4c350?w=600",
      readTime: "6 min read",
    },
  ];

  const filteredBlogs = blogs.filter((blog) => {
    const matchesSearch =
      blog.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      blog.excerpt.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory =
      selectedCategory === "all" || blog.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <>
      <BlogHero />

      <BlogSearchFilter
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        categories={categories}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
      />

      <BlogGrid blogs={filteredBlogs} categories={categories} />
    </>
  );
};

export { Blog };
