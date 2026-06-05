import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import React, { useState } from "react";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import z from "zod";
import { backend_Url } from "../../../../../Config";
import { id } from "zod/v4/locales";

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
  const [services, setServices] = useState([]);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [editItem, setEditItem] = useState(null);

  const getToken = () => localStorage.getItem("token");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(ServiceSchema),
    defaultValues: defaults,
  });

  const fetchServices = async () => {
    try {
      const token = getToken();

      if (!token) {
        alert("You must be logged in to view services.");
        return;
      }

      const res = await axios.get(`${backend_Url}/api/admin/services`, {
        headers: { "x-auth-token": token },
      });

      console.log(res.data);

      if (res.data.success) {
        setServices(res.data.data);
      } else {
        console.error("Failed to fetch users:", res.data.message);
        setServices([]);
      }
    } catch (error) {
      console.error("Fetch services error:", error.response || error.message);
      alert("Failed to fetch services. Please try again.");
    }
  };

  useEffect(() => {
    fetchServices();
  }, []);

  // const filtered = services.filter((s) => {
  //   const matchSearch = s.name.toLowerCase().includes(search.toLowerCase());
  //   const matchCat = categoryFilter === "All" || s.category === categoryFilter;
  //   const matchStatus = statusFilter === "All" || s.status === statusFilter;
  //   return matchSearch && matchCat && matchStatus;
  // });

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

  const onSave = async (data) => {
    try {
      if (editItem) {
        const token = getToken();
        if (!token) throw new errors("No auth token found");
        const res = await axios.put(
          `${backend_Url}/api/admin/services/${editItem._id}`,
          data,
          {
            headers: {
              "x-auth-token": token,
            },
          },
        );
        setServices([
          ...services,
          { id: Date.now(), ...data, bookings: 0, rating: 0 },
        ]);

        setShowModal(false);
      } else {
        const token = getToken();
        if (!token) throw new errors("No auth token found");
        const res = await axios.post(
          `${backend_Url}/api/admin/services`,
          data,
          {
            headers: {
              "x-auth-token": token,
            },
          },
        );
        if (res.data.success) {
          alert("Service added successfully!");
          fetchServices();
          setShowModal(false);
        }

        setServices(
          services.map((s) => (s.id === editItem.id ? { ...s, ...data } : s)),
        );
      }
    } catch (error) {
      console.error("Error fetching users:", error);
    }
  };

  const handleDelete = (id) => {
    if (confirm("Delete this service?"))
      setServices(services.filter((s) => s.id !== id));
  };

  const toggleStatus = (id) => {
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
            {services.length} services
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
            {services.map((s) => (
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
                    {/* <button className="icon-btn view" title="View">
                      👁
                    </button> */}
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
            Showing 1–{services.length} of {services.length} services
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
