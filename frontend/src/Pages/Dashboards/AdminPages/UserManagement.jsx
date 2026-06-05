import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import z from "zod";
import { backend_Url } from "../../../../Config";
import { useEffect } from "react";

const UserSchema = z.object({
  name: z.string().min(3, "Full name must be at least 3 characters"),
  email: z.string().email("Enter a valid email address"),
  phone: z.string().optional(),
  role: z.enum(["employer", "candidate", "maid", "agent", "admin"]),
  city: z.string().min(1, "City is required"),
  status: z.enum(["active", "blocked"]),
});

const UserManagement = () => {
  const roles = ["All", "maid", "client", "seller", "employee"];
  const roleColors = {
    employee: "primary",
    candidate: "purple",
    maid: "info",
    agent: "orange",
    admin: "danger",
  };
  const defaults = {
    name: "",
    email: "",
    phone: "",
    role: "employer",
    city: "",
    status: "active",
  };

  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("All");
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
    resolver: zodResolver(UserSchema),
    defaultValues: defaults,
  });

  const fetchUsers = async () => {
    try {
      const token = getToken();
      if (!token) throw new errors("No auth token found");
      const res = await axios.get(`${backend_Url}/api/users`, {
        headers: {
          "x-auth-token": token,
        },
      });
      console.log("Fetched users:", res.data);

      if (res.data.success) {
        setUsers(res.data.data);
      } else {
        console.error("Failed to fetch users:", res.data.message);
        setUsers([]);
      }
    } catch (error) {
      console.error("Error fetching users:", error);
    }
  };
  useEffect(() => {
    fetchUsers();
  }, []);

  // const usersArray = users.filter((u) => {
  //   const ms =
  //     u.name.toLowerCase().includes(search.toLowerCase()) ||
  //     u.email.toLowerCase().includes(search.toLowerCase());
  //   const mr = roleFilter === "All" || u.role === roleFilter;
  //   const mst = statusFilter === "All" || u.status === statusFilter;
  //   return ms && mr && mst;
  // });

  const openAdd = () => {
    setEditItem(null);
    reset(defaults);
    setShowModal(true);
  };
  const openEdit = (u) => {
    setEditItem(u);
    reset({
      name: u.name,
      email: u.email,
      phone: u.phone,
      role: u.role,
      city: u.city,
      status: u.status,
    });
    setShowModal(true);
  };

  const toggleBlock = (id) => {
    // TODO: Backend — PATCH /api/admin/users/:id/block
    setUsers(
      users.map((u) =>
        u.id === id
          ? { ...u, status: u.status === "active" ? "blocked" : "active" }
          : u,
      ),
    );
  };

  const handleDelete = (id) => {
    // TODO: Backend — DELETE /api/admin/users/:id
    if (confirm("Delete this user? This action cannot be undone."))
      setUsers(users.filter((u) => u.id !== id));
  };

  const onSubmit = (data) => {
    if (editItem) {
      // TODO: Backend — PUT /api/admin/users/:editItem.id
      setUsers(
        users.map((u) => (u.id === editItem.id ? { ...u, ...data } : u)),
      );
    } else {
      // TODO: Backend — POST /api/admin/users
      setUsers([
        ...users,
        { id: Date.now(), ...data, joined: "May 8, 2024", orders: 0 },
      ]);
    }
    setShowModal(false);
  };
  return (
    <>
      <div className="page-header">
        <div>
          <div className="page-title">User Management</div>
          <div className="page-subtitle">
            Manage all platform users, roles and access
          </div>
        </div>
        <button className="btn btn-primary" onClick={openAdd}>
          + Add User
        </button>
      </div>

      <div
        className="stats-grid"
        style={{ gridTemplateColumns: "repeat(5, 1fr)" }}
      >
        {[
          {
            label: "Total Users",
            value: users.length,
            icon: "👥",
            color: "#4f6ef7",
            bg: "#e8ecff",
          },
          {
            label: "Clients",
            value: users.filter((u) => u.role === "client").length,
            icon: "✅",
            color: "#22c55e",
            bg: "#dcfce7",
          },
          {
            label: "Sellers",
            value: users.filter((u) => u.role === "seller").length,
            icon: "🚫",
            color: "#ef4444",
            bg: "#fee2e2",
          },
          {
            label: "Employers",
            value: users.filter((u) => u.role === "employer").length,
            icon: "🏢",
            color: "#8b5cf6",
            bg: "#ede9fe",
          },
          {
            label: "Maids",
            value: users.filter((u) => u.role === "maid").length,
            icon: "🏠",
            color: "#06b6d4",
            bg: "#cffafe",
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
            placeholder="Search by name or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select
            className="select-filter"
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
          >
            {roles.map((r) => (
              <option key={r}>{r}</option>
            ))}
          </select>
          <select
            className="select-filter"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option>All</option>
            <option>active</option>
            <option>blocked</option>
          </select>
          <span
            style={{
              marginLeft: "auto",
              fontSize: 12,
              color: "var(--text-muted)",
            }}
          >
            {users.length} users
          </span>
        </div>
        <table className="data-table">
          <thead>
            <tr>
              <th>User</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Role</th>
              <th>Address</th>
              <th>Joined</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id}>
                <td>
                  <div
                    style={{ display: "flex", alignItems: "center", gap: 8 }}
                  >
                    <div
                      className="avatar"
                      style={{
                        background:
                          u.role === "employer"
                            ? "var(--primary)"
                            : u.role === "maid"
                              ? "var(--info)"
                              : u.role === "agent"
                                ? "var(--orange)"
                                : "var(--purple)",
                      }}
                    >
                      {u.fullName.charAt(0).toUpperCase()}
                    </div>
                    <span style={{ fontWeight: 600 }}>{u.fullName}</span>
                  </div>
                </td>
                <td style={{ fontSize: 12 }}>{u.email}</td>
                <td style={{ fontSize: 12 }}>{u.phone}</td>
                <td>
                  <span
                    className={`badge badge-${roleColors[u.role] || "info"}`}
                  >
                    {u.role}
                  </span>
                </td>
                <td>{u.permanentAddress}</td>
                <td style={{ fontSize: 12 }}>
                  {new Date(u.createdAt).toISOString().split("T")[0]}
                </td>
                <td>
                  <span
                    className={`badge badge-${u.status === "active" ? "success" : "danger"}`}
                  >
                    {u.status}
                  </span>
                </td>
                <td>
                  <div className="table-actions">
                    <button className="icon-btn view">👁</button>
                    <button
                      className={`btn btn-sm ${u.status === "active" ? "btn-secondary" : "btn-success"}`}
                      onClick={() => toggleBlock(u.id)}
                    >
                      {u.status === "active" ? "Block" : "Unblock"}
                    </button>
                    <button
                      className="icon-btn edit"
                      onClick={() => openEdit(u)}
                    >
                      ✏️
                    </button>
                    <button
                      className="icon-btn delete"
                      onClick={() => handleDelete(u.id)}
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
            Showing {users.length} of {users.length} users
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
                {editItem ? "Edit User" : "Add New User"}
              </span>
              <button
                type="button"
                className="modal-close"
                onClick={() => setShowModal(false)}
              >
                ×
              </button>
            </div>
            <form onSubmit={handleSubmit(onSubmit)}>
              <div className="modal-body">
                <div className="form-group">
                  <label className="form-label">Full Name *</label>
                  <input
                    className={`form-control${errors.fullName ? " input-error" : ""}`}
                    placeholder="Full name"
                    {...register("fullName")}
                  />
                  {errors.fullName && (
                    <span className="field-error">
                      {errors.fullName.message}
                    </span>
                  )}
                </div>
                <div className="form-group">
                  <label className="form-label">Email *</label>
                  <input
                    className={`form-control${errors.email ? " input-error" : ""}`}
                    type="email"
                    placeholder="user@email.com"
                    {...register("email")}
                  />
                  {errors.email && (
                    <span className="field-error">{errors.email.message}</span>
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
                    <label className="form-label">Phone</label>
                    <input
                      className="form-control"
                      placeholder="0300-0000000"
                      {...register("phone")}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">City *</label>
                    <input
                      className={`form-control${errors.permanentAddress ? " input-error" : ""}`}
                      {...register("permanentAddress")}
                    />
                    {errors.permanentAddress && (
                      <span className="field-error">
                        {errors.permanentAddress.message}
                      </span>
                    )}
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
                    <label className="form-label">Role *</label>
                    <select className="form-control" {...register("role")}>
                      {roles
                        .filter((r) => r !== "All")
                        .map((r) => (
                          <option key={r}>{r}</option>
                        ))}
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Status</label>
                    <select className="form-control" {...register("status")}>
                      <option>active</option>
                      <option>blocked</option>
                    </select>
                  </div>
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
                  {editItem ? "Update User" : "Add User"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export { UserManagement };
