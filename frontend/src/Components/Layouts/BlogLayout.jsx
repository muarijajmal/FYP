import React from "react";
import { Route, Routes } from "react-router-dom";
import { Blog } from "../../Pages/BlogPage/Blog";

const BlogLayout = () => {
  return (
    <>
      <Routes>
        <Route>
          <Route path="/blog" element={<Blog />} />
        </Route>
      </Routes>
    </>
  );
};

export { BlogLayout };
