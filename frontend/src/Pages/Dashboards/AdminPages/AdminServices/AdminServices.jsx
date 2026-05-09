import { zodResolver } from "@hookform/resolvers/zod";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import z from "zod";

const ServiceSchema = z.object({
  name: z.string().min(2, "Service name must be at least 2 characters"),
  category: z.string().min(1, "Category is required"),
  price: z
    .string()
    .min(1, "Price is required")
    .regex(/^PKR/, "Price must start with PKR (e.g. PKR 2,500)"),
  status: z.enum(["active", "inactive"]),
});

const AdminServices = () => {
  const initialServices = [
    {
      id: 1,
      name: "House Cleaning",
      category: "Cleaning",
      price: "PKR 2,500",
      bookings: 342,
      status: "active",
      rating: 4.8,
    },
    {
      id: 2,
      name: "Cook Service",
      category: "Cooking",
      price: "PKR 5,000/mo",
      bookings: 280,
      status: "active",
      rating: 4.9,
    },
    {
      id: 3,
      name: "Babysitter",
      category: "Childcare",
      price: "PKR 3,000",
      bookings: 195,
      status: "active",
      rating: 4.7,
    },
    {
      id: 4,
      name: "Driver",
      category: "Transport",
      price: "PKR 4,000/mo",
      bookings: 150,
      status: "active",
      rating: 4.6,
    },
    {
      id: 5,
      name: "Gardener",
      category: "Gardening",
      price: "PKR 1,500",
      bookings: 98,
      status: "active",
      rating: 4.5,
    },
    {
      id: 6,
      name: "Laundry",
      category: "Cleaning",
      price: "PKR 1,000",
      bookings: 210,
      status: "inactive",
      rating: 4.3,
    },
    {
      id: 7,
      name: "Plumber",
      category: "Repair",
      price: "PKR 2,000",
      bookings: 87,
      status: "active",
      rating: 4.4,
    },
    {
      id: 8,
      name: "Electrician",
      category: "Repair",
      price: "PKR 2,500",
      bookings: 120,
      status: "active",
      rating: 4.6,
    },
    {
      id: 9,
      name: "Painter",
      category: "Renovation",
      price: "PKR 3,500/day",
      bookings: 55,
      status: "inactive",
      rating: 4.2,
    },
    {
      id: 10,
      name: "Security Guard",
      category: "Security",
      price: "PKR 18,000/mo",
      bookings: 34,
      status: "active",
      rating: 4.7,
    },
  ];

  const categories = [
    "All",
    "Cleaning",
    "Cooking",
    "Childcare",
    "Transport",
    "Gardening",
    "Repair",
    "Renovation",
    "Security",
  ];

  const defaults = {
    name: "",
    category: "Cleaning",
    price: "",
    status: "active",
  };
  const [services, setServices] = useState(initialServices);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [editItem, setEditItem] = useState(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(ServiceSchema),
    defaultValues: defaults,
  });

  const filtered = services.filter((s) => {
    const matchSearch = s.name.toLowerCase().includes(search.toLowerCase());
    const matchCat = categoryFilter === "All" || s.category === categoryFilter;
    const matchStatus = statusFilter === "All" || s.status === statusFilter;
    return matchSearch && matchCat && matchStatus;
  });

  const openAdd = () => {
    setEditItem(null);
    reset(defaults);
    setShowModal(true);
  };

  const openEdit = (item) => {
    setEditItem(item);
    reset({
      name: item.name,
      category: item.category,
      price: item.price,
      status: item.status,
    });
    setShowModal(true);
  };

  const onSave = (data) => {
    if (editItem) {
      // TODO: Backend — PUT /api/admin/services/:editItem.id
      setServices(
        services.map((s) => (s.id === editItem.id ? { ...s, ...data } : s)),
      );
    } else {
      // TODO: Backend — POST /api/admin/services
      setServices([
        ...services,
        { id: Date.now(), ...data, bookings: 0, rating: 0 },
      ]);
    }
    setShowModal(false);
  };

  const handleDelete = (id) => {
    // TODO: Backend — DELETE /api/admin/services/:id
    if (confirm("Delete this service?"))
      setServices(services.filter((s) => s.id !== id));
  };

  const toggleStatus = (id) => {
    // TODO: Backend — PATCH /api/admin/services/:id/toggle-status
    setServices(
      services.map((s) =>
        s.id === id
          ? { ...s, status: s.status === "active" ? "inactive" : "active" }
          : s,
      ),
    );
  };
  return (
    <>
      <div className="page-header">
        <div>
          <div className="page-title">Services Management</div>
          <div className="page-subtitle">
            Manage all platform services and offerings
          </div>
        </div>
        <button className="btn btn-primary" onClick={openAdd}>
          + Add Service
        </button>
      </div>

      <div
        className="stats-grid"
        style={{ gridTemplateColumns: "repeat(4, 1fr)" }}
      >
        {[
          {
            label: "Total Services",
            value: services.length,
            icon: "🛠️",
            color: "#4f6ef7",
            bg: "#e8ecff",
          },
          {
            label: "Active",
            value: services.filter((s) => s.status === "active").length,
            icon: "✅",
            color: "#22c55e",
            bg: "#dcfce7",
          },
          {
            label: "Inactive",
            value: services.filter((s) => s.status === "inactive").length,
            icon: "⏸️",
            color: "#f59e0b",
            bg: "#fef3c7",
          },
          {
            label: "Total Bookings",
            value: services.reduce((a, s) => a + s.bookings, 0),
            icon: "📋",
            color: "#8b5cf6",
            bg: "#ede9fe",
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
            placeholder="Search services..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select
            className="select-filter"
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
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
            <option>active</option>
            <option>inactive</option>
          </select>
          <span
            style={{
              marginLeft: "auto",
              fontSize: 12,
              color: "var(--text-muted)",
            }}
          >
            {filtered.length} services
          </span>
        </div>
        <table className="data-table">
          <thead>
            <tr>
              <th>Service Name</th>
              <th>Category</th>
              <th>Price</th>
              <th>Bookings</th>
              <th>Rating</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((s) => (
              <tr key={s.id}>
                <td>
                  <span style={{ fontWeight: 600 }}>{s.name}</span>
                </td>
                <td>
                  <span className="badge badge-primary">{s.category}</span>
                </td>
                <td>{s.price}</td>
                <td>{s.bookings}</td>
                <td>
                  <span style={{ color: "#f59e0b", fontWeight: 600 }}>
                    ★ {s.rating}
                  </span>
                </td>
                <td>
                  <button
                    onClick={() => toggleStatus(s.id)}
                    className={`badge ${s.status === "active" ? "badge-success" : "badge-danger"}`}
                    style={{ cursor: "pointer", border: "none" }}
                  >
                    {s.status}
                  </button>
                </td>
                <td>
                  <div className="table-actions">
                    <button className="icon-btn view" title="View">
                      👁
                    </button>
                    <button
                      className="icon-btn edit"
                      title="Edit"
                      onClick={() => openEdit(s)}
                    >
                      ✏️
                    </button>
                    <button
                      className="icon-btn delete"
                      title="Delete"
                      onClick={() => handleDelete(s.id)}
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
            Showing 1–{filtered.length} of {filtered.length} services
          </span>
          <div className="pagination-pages">
            <button className="page-btn active">1</button>
            <button className="page-btn">2</button>
            <button className="page-btn">3</button>
          </div>
        </div>
      </div>

      {showModal && (
        <div className="modal-backdrop" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <span className="modal-title">
                {editItem ? "Edit Service" : "Add New Service"}
              </span>
              <button
                className="modal-close"
                onClick={() => setShowModal(false)}
              >
                ×
              </button>
            </div>
            <form onSubmit={handleSubmit(onSave)}>
              <div className="modal-body">
                <div className="form-group">
                  <label className="form-label">Service Name *</label>
                  <input
                    className={`form-control${errors.name ? " input-error" : ""}`}
                    placeholder="e.g. House Cleaning"
                    {...register("name")}
                  />
                  {errors.name && (
                    <span className="field-error">{errors.name.message}</span>
                  )}
                </div>
                <div className="form-group">
                  <label className="form-label">Category *</label>
                  <select
                    className={`form-control${errors.category ? " input-error" : ""}`}
                    {...register("category")}
                  >
                    {categories
                      .filter((c) => c !== "All")
                      .map((c) => (
                        <option key={c}>{c}</option>
                      ))}
                  </select>
                  {errors.category && (
                    <span className="field-error">
                      {errors.category.message}
                    </span>
                  )}
                </div>
                <div className="form-group">
                  <label className="form-label">Price *</label>
                  <input
                    className={`form-control${errors.price ? " input-error" : ""}`}
                    placeholder="e.g. PKR 2,500"
                    {...register("price")}
                  />
                  {errors.price && (
                    <span className="field-error">{errors.price.message}</span>
                  )}
                </div>
                <div className="form-group">
                  <label className="form-label">Status</label>
                  <select className="form-control" {...register("status")}>
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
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
                  {editItem ? "Update" : "Add Service"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export { AdminServices };
