import { zodResolver } from "@hookform/resolvers/zod";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import z from "zod";

const BlogSchema = z.object({
  title: z.string().min(10, "Post title must be at least 10 characters"),
  category: z.string().min(1, "Category is required"),
  author: z.string().min(2, "Author name is required"),
  status: z.enum(["draft", "published"]),
  content: z.string().optional(),
});

const BlogManagement = () => {
  const initialPosts = [
    {
      id: 1,
      title: "Top 10 Tips for Hiring a House Maid",
      category: "Hiring Tips",
      author: "Admin",
      views: 2400,
      comments: 18,
      status: "published",
      date: "May 1, 2024",
    },
    {
      id: 2,
      title: "How to Find a Reliable Cook in Lahore",
      category: "Guides",
      author: "Admin",
      views: 1800,
      comments: 12,
      status: "published",
      date: "Apr 28, 2024",
    },
    {
      id: 3,
      title: "Benefits of Professional Training for Domestic Workers",
      category: "Training",
      author: "Admin",
      views: 980,
      comments: 7,
      status: "published",
      date: "Apr 20, 2024",
    },
    {
      id: 4,
      title: "Understanding Maid Hiring Laws in Pakistan",
      category: "Legal",
      author: "Admin",
      views: 3200,
      comments: 24,
      status: "published",
      date: "Apr 15, 2024",
    },
    {
      id: 5,
      title: "Marketplace Launch: New Products Available",
      category: "Announcements",
      author: "Admin",
      views: 560,
      comments: 3,
      status: "draft",
      date: "May 5, 2024",
    },
    {
      id: 6,
      title: "5 Questions to Ask Before Hiring a Driver",
      category: "Hiring Tips",
      author: "Admin",
      views: 1500,
      comments: 11,
      status: "published",
      date: "Apr 10, 2024",
    },
    {
      id: 7,
      title: "How Our Commission System Works",
      category: "Platform Info",
      author: "Admin",
      views: 890,
      comments: 5,
      status: "draft",
      date: "May 6, 2024",
    },
  ];

  const categories = [
    "All",
    "Hiring Tips",
    "Guides",
    "Training",
    "Legal",
    "Announcements",
    "Platform Info",
  ];
  const statusColors = { published: "success", draft: "warning" };
  const defaults = {
    title: "",
    category: "Guides",
    author: "Admin",
    status: "draft",
    content: "",
  };
  const [posts, setPosts] = useState(initialPosts);
  const [search, setSearch] = useState("");
  const [catFilter, setCatFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [editItem, setEditItem] = useState(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(BlogSchema),
    defaultValues: defaults,
  });

  const filtered = posts.filter((p) => {
    const ms = p.title.toLowerCase().includes(search.toLowerCase());
    const mc = catFilter === "All" || p.category === catFilter;
    const mst = statusFilter === "All" || p.status === statusFilter;
    return ms && mc && mst;
  });

  const openAdd = () => {
    setEditItem(null);
    reset(defaults);
    setShowModal(true);
  };
  const openEdit = (p) => {
    setEditItem(p);
    reset({
      title: p.title,
      category: p.category,
      author: p.author,
      status: p.status,
      content: "",
    });
    setShowModal(true);
  };

  const handlePublish = (id) => {
    // TODO: Backend — PATCH /api/admin/blog/:id/publish
    setPosts(
      posts.map((p) =>
        p.id === id
          ? { ...p, status: p.status === "published" ? "draft" : "published" }
          : p,
      ),
    );
  };

  const handleDelete = (id) => {
    // TODO: Backend — DELETE /api/admin/blog/:id
    if (confirm("Delete this post?"))
      setPosts(posts.filter((p) => p.id !== id));
  };

  const onSave = (data) => {
    const today = new Date().toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
    if (editItem) {
      // TODO: Backend — PUT /api/admin/blog/:editItem.id
      setPosts(
        posts.map((p) => (p.id === editItem.id ? { ...p, ...data } : p)),
      );
    } else {
      // TODO: Backend — POST /api/admin/blog
      setPosts([
        ...posts,
        { id: Date.now(), ...data, views: 0, comments: 0, date: today },
      ]);
    }
    setShowModal(false);
  };

  return (
    <>
      <div className="page-header">
        <div>
          <div className="page-title">Blog Management</div>
          <div className="page-subtitle">
            Create and manage blog posts and articles
          </div>
        </div>
        <button className="btn btn-primary" onClick={openAdd}>
          + New Post
        </button>
      </div>

      <div
        className="stats-grid"
        style={{ gridTemplateColumns: "repeat(4, 1fr)" }}
      >
        {[
          {
            label: "Total Posts",
            value: posts.length,
            icon: "✏️",
            color: "#f97316",
            bg: "#ffedd5",
          },
          {
            label: "Published",
            value: posts.filter((p) => p.status === "published").length,
            icon: "📢",
            color: "#22c55e",
            bg: "#dcfce7",
          },
          {
            label: "Drafts",
            value: posts.filter((p) => p.status === "draft").length,
            icon: "📝",
            color: "#f59e0b",
            bg: "#fef3c7",
          },
          {
            label: "Total Views",
            value: posts.reduce((a, p) => a + p.views, 0).toLocaleString(),
            icon: "👁",
            color: "#4f6ef7",
            bg: "#e8ecff",
          },
        ].map((s, i) => (
          <div key={i} className="stat-card">
            <div
              className="stat-icon"
              style={{ background: s.bg, color: s.color }}
            >
              {s.icon}
            </div>
            <div className="stat-info">
              <div className="stat-value">{s.value}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="table-container">
        <div className="filters-bar">
          <input
            className="search-input"
            placeholder="Search posts..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select
            className="select-filter"
            value={catFilter}
            onChange={(e) => setCatFilter(e.target.value)}
          >
            {categories.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
          <select
            className="select-filter"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option>All</option>
            <option>published</option>
            <option>draft</option>
          </select>
          <span
            style={{
              marginLeft: "auto",
              fontSize: 12,
              color: "var(--text-muted)",
            }}
          >
            {filtered.length} posts
          </span>
        </div>
        <table className="data-table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Category</th>
              <th>Author</th>
              <th>Views</th>
              <th>Comments</th>
              <th>Date</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((p) => (
              <tr key={p.id}>
                <td>
                  <span style={{ fontWeight: 600 }}>{p.title}</span>
                </td>
                <td>
                  <span className="badge badge-orange">{p.category}</span>
                </td>
                <td>{p.author}</td>
                <td>{p.views.toLocaleString()}</td>
                <td>{p.comments}</td>
                <td>{p.date}</td>
                <td>
                  <span className={`badge badge-${statusColors[p.status]}`}>
                    {p.status}
                  </span>
                </td>
                <td>
                  <div className="table-actions">
                    <button
                      className="btn btn-sm btn-secondary"
                      onClick={() => handlePublish(p.id)}
                    >
                      {p.status === "published" ? "Unpublish" : "Publish"}
                    </button>
                    <button
                      className="icon-btn edit"
                      onClick={() => openEdit(p)}
                    >
                      ✏️
                    </button>
                    <button
                      className="icon-btn delete"
                      onClick={() => handleDelete(p.id)}
                    >
                      🗑
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="pagination">
          <span>
            Showing {filtered.length} of {posts.length} posts
          </span>
          <div className="pagination-pages">
            <button className="page-btn active">1</button>
            <button className="page-btn">2</button>
          </div>
        </div>
      </div>

      {showModal && (
        <div className="modal-backdrop" onClick={() => setShowModal(false)}>
          <div
            className="modal"
            style={{ maxWidth: 600 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-header">
              <span className="modal-title">
                {editItem ? "Edit Post" : "New Blog Post"}
              </span>
              <button
                type="button"
                className="modal-close"
                onClick={() => setShowModal(false)}
              >
                ×
              </button>
            </div>
            <form onSubmit={handleSubmit(onSave)}>
              <div className="modal-body">
                <div className="form-group">
                  <label className="form-label">
                    Post Title *{" "}
                    <span
                      style={{ fontWeight: 400, color: "var(--text-muted)" }}
                    >
                      (min 10 characters)
                    </span>
                  </label>
                  <input
                    className={`form-control${errors.title ? " input-error" : ""}`}
                    placeholder="Enter post title..."
                    {...register("title")}
                  />
                  {errors.title && (
                    <span className="field-error">{errors.title.message}</span>
                  )}
                </div>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: 12,
                  }}
                >
                  <div className="form-group">
                    <label className="form-label">Author *</label>
                    <input
                      className={`form-control${errors.author ? " input-error" : ""}`}
                      {...register("author")}
                    />
                    {errors.author && (
                      <span className="field-error">
                        {errors.author.message}
                      </span>
                    )}
                  </div>
                  <div className="form-group">
                    <label className="form-label">Category</label>
                    <select className="form-control" {...register("category")}>
                      {categories
                        .filter((c) => c !== "All")
                        .map((c) => (
                          <option key={c}>{c}</option>
                        ))}
                    </select>
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Status</label>
                  <select className="form-control" {...register("status")}>
                    <option>draft</option>
                    <option>published</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Content</label>
                  <textarea
                    className="form-control"
                    rows={6}
                    placeholder="Write your blog post content here..."
                    style={{ resize: "vertical" }}
                    {...register("content")}
                  />
                </div>
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setShowModal(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  {editItem ? "Update Post" : "Create Post"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export { BlogManagement };
