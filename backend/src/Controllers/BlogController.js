
// controllers/blogController.js

import { Blog } from "../models/BlogSchema.js";

// 1. GET ALL BLOGS (Sab blogs dikhana)
// Jab koi website par blogs page kholega
const getPublishedBlogs = async (req, res) => {
  try {
    // Database se saari blogs nikal lo (jo published hain)
    const blogs = await Blog.find({ status: "published" });
    
    // User ko bhej do
    res.status(200).json({
      success: true,
      data: blogs  // yeh saari blogs hain
    });
    
  } catch (error) {
    // Agar error hai tou bata do
    res.status(500).json({
      success: false,
      message: "Blogs nahi mil saktay"
    });
  }
};

// 2. GET SINGLE BLOG (Ek blog dikhana)
// Jab koi specific blog par click karega
const getBlogBySlug = async (req, res) => {
  try {
    const { slug } = req.params;  // URL se slug le lo (jaise "mastering-silver-polishing")
    
    // Database mein search karo yeh slug wali blog
    const blog = await Blog.findOne({ slug });
    
    // Agar blog nahi mili
    if (!blog) {
      return res.status(404).json({
        success: false,
        message: "Blog nahi mili"
      });
    }
    
    // Views count barhao (logon ne kitni baar dekhi)
    blog.views = blog.views + 1;
    await blog.save();
    
    // Blog bhej do
    res.status(200).json({
      success: true,
      data: blog
    });
    
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Kuch galat ho gaya"
    });
  }
};

// 3. CREATE BLOG (Admin naya blog banayega)
// Jab admin naya blog likh kar submit karega
const createBlog = async (req, res) => {
  try {
    // Form se jo data aaya hai (title, content, etc.)
    const blogData = req.body;
    
    // Database mein naya blog save karo
    const newBlog = await Blog.create(blogData);
    
    // Bata do ke blog ban gaya
    res.status(201).json({
      success: true,
      message: "Blog create ho gaya!",
      data: newBlog
    });
    
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Blog create nahi ho saka"
    });
  }
};

// 4. UPDATE BLOG (Admin blog edit karega)
const updateBlog = async (req, res) => {
  try {
    const { id } = req.params;  // Konsi blog edit karni hai
    const updateData = req.body; // Naya data
    
    // Database mein blog dhundho aur update karo
    const updatedBlog = await Blog.findByIdAndUpdate(id, updateData, { new: true });
    
    res.status(200).json({
      success: true,
      message: "Blog update ho gayi!",
      data: updatedBlog
    });
    
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Update nahi hui"
    });
  }
};

// 5. DELETE BLOG (Admin blog delete karega)
const deleteBlog = async (req, res) => {
  try {
    const { id } = req.params; // Konsi blog delete karni hai
    
    // Database se hata do
    await Blog.findByIdAndDelete(id);
    
    res.status(200).json({
      success: true,
      message: "Blog delete ho gayi!"
    });
    
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Delete nahi hui"
    });
  }
};

export {deleteBlog, updateBlog , createBlog , getBlogBySlug , getPublishedBlogs }