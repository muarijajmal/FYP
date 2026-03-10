import React, { useState } from "react";
import "./Blog.css";
import { BlogHero } from "../../Components/Blog_Components/BlogHero";
import { BlogSearchFilter } from "../../Components/Blog_Components/BlogSearchFilter";
import { BlogGrid } from "../../Components/Blog_Components/BlogGrid";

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
