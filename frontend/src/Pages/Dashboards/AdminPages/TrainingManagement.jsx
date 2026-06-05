import { zodResolver } from "@hookform/resolvers/zod";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import z from "zod";

const TrainingSchema = z.object({
  title: z.string().min(5, "Module title must be at least 5 characters"),
  category: z.string().min(1, "Category is required"),
  instructor: z
    .string()
    .min(3, "Instructor name must be at least 3 characters"),
  duration: z.string().min(1, "Duration is required (e.g. 4 hours)"),
  level: z.enum(["Beginner", "Intermediate", "Advanced"]),
  status: z.enum(["draft", "published"]),
});

const TrainingManagement = () => {
  // const initialModules = [
  //   {
  //     id: 1,
  //     title: "Professional Cleaning Techniques",
  //     category: "Cleaning",
  //     instructor: "Ustad Rafiq",
  //     duration: "4 hours",
  //     enrolled: 124,
  //     completed: 89,
  //     status: "published",
  //     level: "Beginner",
  //   },
  //   {
  //     id: 2,
  //     title: "Advanced Cooking Skills",
  //     category: "Cooking",
  //     instructor: "Chef Kamil",
  //     duration: "8 hours",
  //     enrolled: 98,
  //     completed: 56,
  //     status: "published",
  //     level: "Advanced",
  //   },
  //   {
  //     id: 3,
  //     title: "Child Safety & Care",
  //     category: "Childcare",
  //     instructor: "Dr. Asma",
  //     duration: "6 hours",
  //     enrolled: 75,
  //     completed: 40,
  //     status: "published",
  //     level: "Intermediate",
  //   },
  //   {
  //     id: 4,
  //     title: "Defensive Driving Course",
  //     category: "Transport",
  //     instructor: "Ustad Ramzan",
  //     duration: "10 hours",
  //     enrolled: 60,
  //     completed: 32,
  //     status: "published",
  //     level: "Intermediate",
  //   },
  //   {
  //     id: 5,
  //     title: "Home Garden Basics",
  //     category: "Gardening",
  //     instructor: "Ali Bakhsh",
  //     duration: "3 hours",
  //     enrolled: 45,
  //     completed: 38,
  //     status: "draft",
  //     level: "Beginner",
  //   },
  //   {
  //     id: 6,
  //     title: "Security Protocols & Safety",
  //     category: "Security",
  //     instructor: "Col. Imran",
  //     duration: "12 hours",
  //     enrolled: 30,
  //     completed: 12,
  //     status: "published",
  //     level: "Advanced",
  //   },
  //   {
  //     id: 7,
  //     title: "Customer Service Excellence",
  //     category: "Soft Skills",
  //     instructor: "Samina Malik",
  //     duration: "5 hours",
  //     enrolled: 200,
  //     completed: 150,
  //     status: "published",
  //     level: "Beginner",
  //   },
  // ];

  const categories = [
    "All",
    "Cleaning",
    "Cooking",
    "Childcare",
    "Transport",
    "Gardening",
    "Security",
    "Soft Skills",
  ];
  const statusColors = { published: "success", draft: "warning" };
  const defaults = {
    title: "",
    category: "Cleaning",
    instructor: "",
    duration: "",
    level: "Beginner",
    status: "draft",
  };
  const [modules, setModules] = useState([]);
  const [search, setSearch] = useState("");
  const [catFilter, setCatFilter] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [editItem, setEditItem] = useState(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(TrainingSchema),
    defaultValues: defaults,
  });

  // const filtered = modules.filter((m) => {
  //   const ms = m.title.toLowerCase().includes(search.toLowerCase());
  //   const mc = catFilter === "All" || m.category === catFilter;
  //   return ms && mc;
  // });

  const openAdd = () => {
    setEditItem(null);
    reset(defaults);
    setShowModal(true);
  };
  const openEdit = (m) => {
    setEditItem(m);
    reset({
      title: m.title,
      category: m.category,
      instructor: m.instructor,
      duration: m.duration,
      level: m.level,
      status: m.status,
    });
    setShowModal(true);
  };

  const handlePublish = (id) => {
    // TODO: Backend — PATCH /api/admin/training/:id/publish
    setModules(
      modules.map((m) =>
        m.id === id
          ? { ...m, status: m.status === "published" ? "draft" : "published" }
          : m,
      ),
    );
  };

  const handleDelete = (id) => {
    // TODO: Backend — DELETE /api/admin/training/:id
    if (confirm("Delete this training module?"))
      setModules(modules.filter((m) => m.id !== id));
  };

  const onSave = (data) => {
    if (editItem) {
      // TODO: Backend — PUT /api/admin/training/:editItem.id
      setModules(
        modules.map((m) => (m.id === editItem.id ? { ...m, ...data } : m)),
      );
    } else {
      // TODO: Backend — POST /api/admin/training
      setModules([
        ...modules,
        { id: Date.now(), ...data, enrolled: 0, completed: 0 },
      ]);
    }
    setShowModal(false);
  };
  return (
    <>
      <div className="page-header">
        <div>
          <div className="page-title">Training Management</div>
          <div className="page-subtitle">
            Manage training modules, enrollments and completions
          </div>
        </div>
        <button className="btn btn-primary" onClick={openAdd}>
          + Add Module
        </button>
      </div>

      <div
        className="stats-grid"
        style={{ gridTemplateColumns: "repeat(4, 1fr)" }}
      >
        {[
          {
            label: "Total Modules",
            value: modules.length,
            icon: "🎓",
            color: "#22c55e",
            bg: "#dcfce7",
          },
          {
            label: "Published",
            value: modules.filter((m) => m.status === "published").length,
            icon: "📢",
            color: "#4f6ef7",
            bg: "#e8ecff",
          },
          {
            label: "Total Enrolled",
            value: modules.reduce((a, m) => a + m.enrolled, 0),
            icon: "👥",
            color: "#8b5cf6",
            bg: "#ede9fe",
          },
          {
            label: "Completions",
            value: modules.reduce((a, m) => a + m.completed, 0),
            icon: "✅",
            color: "#f59e0b",
            bg: "#fef3c7",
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
            placeholder="Search modules..."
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
          <span
            style={{
              marginLeft: "auto",
              fontSize: 12,
              color: "var(--text-muted)",
            }}
          >
            {modules.length} modules
          </span>
        </div>
        <table className="data-table">
          <thead>
            <tr>
              <th>Module Title</th>
              <th>Category</th>
              <th>Instructor</th>
              <th>Duration</th>
              <th>Level</th>
              <th>Enrolled</th>
              <th>Completed</th>
              <th>Progress</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {modules.map((m) => {
              const pct =
                m.enrolled > 0
                  ? Math.round((m.completed / m.enrolled) * 100)
                  : 0;
              return (
                <tr key={m.id}>
                  <td>
                    <span style={{ fontWeight: 600 }}>{m.title}</span>
                  </td>
                  <td>
                    <span className="badge badge-info">{m.category}</span>
                  </td>
                  <td>{m.instructor}</td>
                  <td>{m.duration}</td>
                  <td>
                    <span
                      className={`badge ${m.level === "Beginner" ? "badge-success" : m.level === "Intermediate" ? "badge-warning" : "badge-danger"}`}
                    >
                      {m.level}
                    </span>
                  </td>
                  <td>{m.enrolled}</td>
                  <td>{m.completed}</td>
                  <td>
                    <div
                      style={{ display: "flex", alignItems: "center", gap: 6 }}
                    >
                      <div
                        style={{
                          flex: 1,
                          height: 6,
                          background: "var(--border)",
                          borderRadius: 10,
                          overflow: "hidden",
                        }}
                      >
                        <div
                          style={{
                            width: `${pct}%`,
                            height: "100%",
                            background: "var(--success)",
                            borderRadius: 10,
                          }}
                        />
                      </div>
                      <span
                        style={{
                          fontSize: 11,
                          color: "var(--text-muted)",
                          width: 28,
                        }}
                      >
                        {pct}%
                      </span>
                    </div>
                  </td>
                  <td>
                    <span className={`badge badge-${statusColors[m.status]}`}>
                      {m.status}
                    </span>
                  </td>
                  <td>
                    <div className="table-actions">
                      <button
                        className="btn btn-sm btn-secondary"
                        onClick={() => handlePublish(m.id)}
                      >
                        {m.status === "published" ? "Unpublish" : "Publish"}
                      </button>
                      <button
                        className="icon-btn edit"
                        onClick={() => openEdit(m)}
                      >
                        ✏️
                      </button>
                      <button
                        className="icon-btn delete"
                        onClick={() => handleDelete(m.id)}
                      >
                        🗑
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        <div className="pagination">
          <span>
            Showing {modules.length} of {modules.length} modules
          </span>
          <div className="pagination-pages">
            <button className="page-btn active">1</button>
          </div>
        </div>
      </div>

      {showModal && (
        <div className="modal-backdrop" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <span className="modal-title">
                {editItem ? "Edit Module" : "Add Training Module"}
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
                    Module Title *{" "}
                    <span
                      style={{ fontWeight: 400, color: "var(--text-muted)" }}
                    >
                      (min 5 characters)
                    </span>
                  </label>
                  <input
                    className={`form-control${errors.title ? " input-error" : ""}`}
                    placeholder="e.g. Professional Cleaning Techniques"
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
                    <label className="form-label">Category</label>
                    <select className="form-control" {...register("category")}>
                      {categories
                        .filter((c) => c !== "All")
                        .map((c) => (
                          <option key={c}>{c}</option>
                        ))}
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Level</label>
                    <select className="form-control" {...register("level")}>
                      <option>Beginner</option>
                      <option>Intermediate</option>
                      <option>Advanced</option>
                    </select>
                  </div>
                </div>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: 12,
                  }}
                >
                  <div className="form-group">
                    <label className="form-label">Instructor *</label>
                    <input
                      className={`form-control${errors.instructor ? " input-error" : ""}`}
                      placeholder="Instructor name"
                      {...register("instructor")}
                    />
                    {errors.instructor && (
                      <span className="field-error">
                        {errors.instructor.message}
                      </span>
                    )}
                  </div>
                  <div className="form-group">
                    <label className="form-label">Duration *</label>
                    <input
                      className={`form-control${errors.duration ? " input-error" : ""}`}
                      placeholder="e.g. 4 hours"
                      {...register("duration")}
                    />
                    {errors.duration && (
                      <span className="field-error">
                        {errors.duration.message}
                      </span>
                    )}
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Status</label>
                  <select className="form-control" {...register("status")}>
                    <option>draft</option>
                    <option>published</option>
                  </select>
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
                  {editItem ? "Update" : "Create Module"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export { TrainingManagement };
