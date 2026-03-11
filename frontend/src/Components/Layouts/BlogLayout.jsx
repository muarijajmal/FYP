import React from "react";
import { Route, Routes } from "react-router-dom";
import { Blog } from "../../Pages/BlogPage/Blog";
import { BlogHeader } from "../Blog_Components/BlogDetailPage_Components/BlogHeader/BlogHeader";
import { BlogArticle } from "../Blog_Components/BlogDetailPage_Components/BlogArticle/BlogArticle";
import { MainLayout } from "./Home/MainLayout";
import { BlogDetailPage } from "../../Pages/BlogPage/BlogDetailpage/BlogDetailPage";
import { BlogCard } from "../Blog_Components/BlogCard/BlogCard";

const BlogLayout = () => {
  return (
    <>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/blog" element={<Blog />} />
          <Route path="/header" element={<BlogHeader />} />
          <Route path="/article" element={<BlogArticle />} />
          <Route path="/card" element={<BlogCard />} />

        </Route>
        <Route path="/blog/:id" element={<BlogDetailPage />} />
      </Routes>
    </>
  );
};

export { BlogLayout };
