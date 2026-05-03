import express from "express";
import {
  createBlog,
  deleteBlog,
  getBlogBySlug,
  getPublishedBlogs,
  updateBlog,
} from "../Controllers/BlogController.js";

const BlogRoutes = express.Router();

BlogRoutes.get("/all", getPublishedBlogs);
BlogRoutes.get("/:slug", getBlogBySlug);

BlogRoutes.post("/admin/create", createBlog);
BlogRoutes.put("/admin/update/:id", updateBlog);
BlogRoutes.delete("/admin/delete/:id", deleteBlog);

export { BlogRoutes };
