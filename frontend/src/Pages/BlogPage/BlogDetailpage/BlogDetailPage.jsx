import React from "react";
import "./BlogDetailpage.css";
import { BlogHeader } from "../../../Components/Blog_Components/BlogDetailPage_Components/BlogHeader/BlogHeader";
import { BlogArticle } from "../../../Components/Blog_Components/BlogDetailPage_Components/BlogArticle/BlogArticle";
import { RelatedPosts } from "../../../Components/Blog_Components/BlogDetailPage_Components/RelatedPosts/RelatedPosts";
import { useParams } from "react-router-dom";
import { BlogSidebar } from "../../../Components/Blog_Components/BlogDetailPage_Components/BlogSidebar/BlogSidebar";
import { BlogComments } from "../../../Components/Blog_Components/BlogDetailPage_Components/BlogComments/BlogComments";

const BlogDetailPage = () => {
  const { id } = useParams();

  const blogs = [
    {
      id: 1,
      title: "10 Essential Cleaning Tips for a Spotless Home",
      category: "Cleaning Tips",
      author: "Sarah Johnson",
      date: "March 1, 2026",
      readTime: "5 min read",
      image:
        "https://images.unsplash.com/photo-1581578949510-fa7315c4c350?w=1200",
      content: `
      <p>Maintaining a clean and organized home doesn't have to be overwhelming. With the right techniques and habits, you can keep your space spotless with minimal effort. Here are 10 essential cleaning tips that professional cleaners swear by.</p>

      <h2>1. Start from the Top</h2>
      <p>Always begin cleaning from the highest points in a room and work your way down. This prevents dust and debris from falling onto already-cleaned surfaces. Start with ceiling fans, light fixtures, and high shelves before moving to furniture and floors.</p>

      <h2>2. Use the Right Tools</h2>
      <p>Investing in quality cleaning tools makes a significant difference. Microfiber cloths are superior to traditional rags because they trap dirt and bacteria more effectively. A good vacuum with HEPA filtration ensures thorough cleaning of carpets and upholstery.</p>

      <h2>3. Declutter First</h2>
      <p>Before you start cleaning, remove clutter from surfaces and floors. It's much easier to clean when you're not working around objects. This also helps you identify areas that need special attention.</p>

      <h2>4. Create a Cleaning Schedule</h2>
      <p>Consistency is key to maintaining a clean home. Create a daily, weekly, and monthly cleaning schedule. Daily tasks might include dishes and countertops, while deep cleaning tasks like window washing can be monthly.</p>

      <h2>5. Master the Two-Minute Rule</h2>
      <p>If a task takes less than two minutes, do it immediately. This prevents small messes from accumulating into larger cleaning projects.</p>
      `,
    },
  ];

  const blog = blogs.find((b) => b.id === Number(id));

  const categories = [
    { id: 1, name: "Cleaning Tips" },
    { id: 2, name: "Business" },
    { id: 3, name: "Eco Friendly" },
    { id: 4, name: "Career" },
  ];

  const relatedPosts = [
    {
      id: 2,
      title: "Starting Your Own Cleaning Business",
      image:
        "https://images.unsplash.com/photo-1581578949510-fa7315c4c350?w=400",
    },
    {
      id: 3,
      title: "Eco-Friendly Cleaning Methods",
      image:
        "https://images.unsplash.com/photo-1581578949510-fa7315c4c350?w=400",
    },
    {
      id: 4,
      title: "Career Growth in Cleaning Industry",
      image:
        "https://images.unsplash.com/photo-1581578949510-fa7315c4c350?w=400",
    },
  ];

  if (!blog) {
    return <h2>Blog not found</h2>;
  }

  return (
    <>
      <main className="blog-layout">
        <BlogHeader />

        <BlogArticle blog={blog} />

        <BlogSidebar blogs={blogs} categories={categories} />

        <RelatedPosts posts={relatedPosts} />

        <BlogComments blogId={blog.id} />
      </main>
    </>
  );
};

export { BlogDetailPage };
