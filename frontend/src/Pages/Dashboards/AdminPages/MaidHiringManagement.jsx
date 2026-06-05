import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import z from "zod";
import { backend_Url } from "../../../../Config";

const MaidSchema = z.object({
  name: z.string().min(3, "Full name must be at least 3 characters"),
  age: z.union([
    z
      .string()
      .regex(/^\d+$/, "Age must be a number")
      .refine((v) => +v >= 18 && +v <= 65, "Age must be between 18 and 65"),
    z
      .number()
      .min(18, "Age must be at least 18")
      .max(65, "Age must be at most 65"),
  ]),
  city: z.string().min(1, "City is required"),
  phone: z
    .string()
    .regex(
      /^(03\d{2}-?\d{7}|03\d{9})$/,
      "Enter a valid Pakistani phone number (e.g. 0300-1234567)",
    )
    .or(z.string().min(1, "Phone is required")),
  experience: z.string().min(1, "Experience is required"),
  status: z.enum(["pending", "verified", "suspended"]),
});

const MaidHiringManagement = () => {
  // const initialMaids = [
  //   {
  //     id: 1,
  //     name: "Fatima Bibi",
  //     age: "35",
  //     city: "Lahore",
  //     skills: ["Cleaning", "Cooking"],
  //     experience: "5 yrs",
  //     status: "verified",
  //     rating: 4.8,
  //     phone: "0300-1234567",
  //     joined: "Jan 2024",
  //   },
  //   {
  //     id: 2,
  //     name: "Zainab Khatoon",
  //     age: "28",
  //     city: "Karachi",
  //     skills: ["Babysitting", "Cleaning"],
  //     experience: "3 yrs",
  //     status: "pending",
  //     rating: 4.5,
  //     phone: "0312-9876543",
  //     joined: "Feb 2024",
  //   },
  //   {
  //     id: 3,
  //     name: "Rubina Parveen",
  //     age: "42",
  //     city: "Islamabad",
  //     skills: ["Cooking", "Ironing"],
  //     experience: "10 yrs",
  //     status: "verified",
  //     rating: 4.9,
  //     phone: "0321-4567890",
  //     joined: "Nov 2023",
  //   },
  //   {
  //     id: 4,
  //     name: "Amna Shaheen",
  //     age: "31",
  //     city: "Faisalabad",
  //     skills: ["Cleaning"],
  //     experience: "2 yrs",
  //     status: "suspended",
  //     rating: 3.8,
  //     phone: "0333-1112233",
  //     joined: "Mar 2024",
  //   },
  //   {
  //     id: 5,
  //     name: "Nasreen Akhtar",
  //     age: "38",
  //     city: "Rawalpindi",
  //     skills: ["Cooking", "Childcare"],
  //     experience: "7 yrs",
  //     status: "verified",
  //     rating: 4.7,
  //     phone: "0345-6789012",
  //     joined: "Dec 2023",
  //   },
  //   {
  //     id: 6,
  //     name: "Shaista Begum",
  //     age: "45",
  //     city: "Peshawar",
  //     skills: ["Cleaning", "Ironing", "Cooking"],
  //     experience: "12 yrs",
  //     status: "verified",
  //     rating: 4.6,
  //     phone: "0307-8901234",
  //     joined: "Oct 2023",
  //   },
  //   {
  //     id: 7,
  //     name: "Maria Aslam",
  //     age: "25",
  //     city: "Multan",
  //     skills: ["Babysitting"],
  //     experience: "1 yr",
  //     status: "pending",
  //     rating: 0,
  //     phone: "0315-5678901",
  //     joined: "May 2024",
  //   },
  // ];

  const cities = [
    "All",
    "Lahore",
    "Karachi",
    "Islamabad",
    "Faisalabad",
    "Rawalpindi",
    "Peshawar",
    "Multan",
  ];
  const statusColor = {
    verified: "success",
    pending: "warning",
    suspended: "danger",
  };

  const defaults = {
    name: "",
    age: "",
    city: "",
    phone: "",
    experience: "",
    status: "pending",
  };
  const [maids, setMaids] = useState([]);
  const [search, setSearch] = useState("");
  const [cityFilter, setCityFilter] = useState("All");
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
    resolver: zodResolver(MaidSchema),
    defaultValues: defaults,
  });
  const fetchMaids = async () => {
    try {
      const token = getToken();
      if (!token) throw new errors("no auth found");
      const res = await axios.get(`${backend_Url}/api/employee/allmaid`, {
        headers: {
          "x-auth-token": token,
        },
      });

      console.log("Fetched maids:", res.data);
      if (res.data.success) {
        setMaids(res.data.data);
      } else {
        console.error("Failed to fetch users:", res.data.message);
        setMaids([]);
      }
    } catch (error) {
      console.error("Error fetching users:", error);
    }
  };

  useEffect(() => {
    fetchMaids();
  }, []);

  // const filtered = maids.filter((m) => {
  //   const matchSearch = m.name.toLowerCase().includes(search.toLowerCase());
  //   const matchCity = cityFilter === "All" || m.city === cityFilter;
  //   const matchStatus = statusFilter === "All" || m.status === statusFilter;
  //   return matchSearch && matchCity && matchStatus;
  // });

  const openAdd = () => {
    setEditItem(null);
    reset(defaults);
    setShowModal(true);
  };
  const openEdit = (m) => {
    setEditItem(m);
    reset({
      name: m.name,
      age: String(m.age),
      city: m.city,
      phone: m.phone,
      experience: m.experience,
      status: m.status,
    });
    setShowModal(true);
  };

  const handleVerify = (id) => {
    // TODO: Backend — PATCH /api/admin/maids/:id/verify
    setMaids(
      maids.map((m) => (m.id === id ? { ...m, status: "verified" } : m)),
    );
  };

  const handleSuspend = (id) => {
    // TODO: Backend — PATCH /api/admin/maids/:id/suspend
    setMaids(
      maids.map((m) => (m.id === id ? { ...m, status: "suspended" } : m)),
    );
  };

  const handleDelete = (id) => {
    // TODO: Backend — DELETE /api/admin/maids/:id
    if (confirm("Remove this maid?"))
      setMaids(maids.filter((m) => m.id !== id));
  };

  const onSave = (data) => {
    if (editItem) {
      // TODO: Backend — PUT /api/admin/maids/:editItem.id
      setMaids(
        maids.map((m) => (m.id === editItem.id ? { ...m, ...data } : m)),
      );
    } else {
      // TODO: Backend — POST /api/admin/maids
      setMaids([
        ...maids,
        { id: Date.now(), ...data, skills: [], rating: 0, joined: "May 2024" },
      ]);
    }
    setShowModal(false);
  };
  return (
    <>
      <div className="page-header">
        <div>
          <div className="page-title">Maid Hiring Management</div>
          <div className="page-subtitle">
            Manage registered maids, verifications and hiring
          </div>
        </div>
        <button className="btn btn-primary" onClick={openAdd}>
          + Register Maid
        </button>
      </div>

      <div
        className="stats-grid"
        style={{ gridTemplateColumns: "repeat(4, 1fr)" }}
      >
        {[
          {
            label: "Total Maids",
            value: maids.length,
            icon: "🏠",
            color: "#06b6d4",
            bg: "#cffafe",
          },
          {
            label: "Verified",
            value: maids.filter((m) => m.status === "verified").length,
            icon: "✅",
            color: "#22c55e",
            bg: "#dcfce7",
          },
          {
            label: "Pending Review",
            value: maids.filter((m) => m.status === "pending").length,
            icon: "⏳",
            color: "#f59e0b",
            bg: "#fef3c7",
          },
          {
            label: "Suspended",
            value: maids.filter((m) => m.status === "suspended").length,
            icon: "🚫",
            color: "#ef4444",
            bg: "#fee2e2",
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
            placeholder="Search maids..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select
            className="select-filter"
            value={cityFilter}
            onChange={(e) => setCityFilter(e.target.value)}
          >
            {cities.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
          <select
            className="select-filter"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option>All</option>
            <option>verified</option>
            <option>pending</option>
            <option>suspended</option>
          </select>
          <span
            style={{
              marginLeft: "auto",
              fontSize: 12,
              color: "var(--text-muted)",
            }}
          >
            {maids.length} records
          </span>
        </div>
        <table className="data-table">
          <thead>
            <tr>
              <th>Maid Name</th>
              <th>Age</th>
              <th>City</th>
              <th>Skills</th>
              <th>Experience</th>
              <th>Rating</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {maids.map((m) => (
              <tr key={m.id}>
                <td>
                  <div
                    style={{ display: "flex", alignItems: "center", gap: 8 }}
                  >
                    <div className="avatar" style={{ background: "#06b6d4" }}>
                      {m.fullName.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <div style={{ fontWeight: 600 }}>{m.fullName}</div>
                      <div style={{ fontSize: 11, color: "var(--text-muted)" }}>
                        {m.phone}
                      </div>
                    </div>
                  </div>
                </td>
                <td>{m.dob}</td>
                <td>{m.address}</td>
                <td>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
                    {m.skills.map((sk, i) => (
                      <span
                        key={i}
                        className="badge badge-info"
                        style={{ fontSize: 10 }}
                      >
                        {sk}
                      </span>
                    ))}
                  </div>
                </td>
                <td>{m.experience}</td>
                <td>
                  {m.rating > 0 ? (
                    <span style={{ color: "#f59e0b", fontWeight: 600 }}>
                      ★ {m.rating}
                    </span>
                  ) : (
                    "—"
                  )}
                </td>
                <td>
                  <span className={`badge badge-${statusColor[m.status]}`}>
                    {m.status}
                  </span>
                </td>
                <td>
                  <div className="table-actions">
                    {m.status === "pending" && (
                      <button
                        className="btn btn-sm btn-success"
                        onClick={() => handleVerify(m.id)}
                      >
                        Verify
                      </button>
                    )}
                    {m.status === "verified" && (
                      <button
                        className="btn btn-sm btn-secondary"
                        onClick={() => handleSuspend(m.id)}
                      >
                        Suspend
                      </button>
                    )}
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
            ))}
          </tbody>
        </table>
        <div className="pagination">
          <span>
            Showing {maids.length} of {maids.length} maids
          </span>
          <div className="pagination-pages">
            <button className="page-btn active">1</button>
            <button className="page-btn">2</button>
          </div>
        </div>
      </div>

      {showModal && (
        <div className="modal-backdrop" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <span className="modal-title">
                {editItem ? "Edit Maid Profile" : "Register New Maid"}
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
                  <label className="form-label">Full Name *</label>
                  <input
                    className={`form-control${errors.name ? " input-error" : ""}`}
                    placeholder="Full name"
                    {...register("name")}
                  />
                  {errors.name && (
                    <span className="field-error">{errors.name.message}</span>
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
                    <label className="form-label">Age *</label>
                    <input
                      className={`form-control${errors.age ? " input-error" : ""}`}
                      type="number"
                      placeholder="18–65"
                      {...register("age")}
                    />
                    {errors.age && (
                      <span className="field-error">{errors.age.message}</span>
                    )}
                  </div>
                  <div className="form-group">
                    <label className="form-label">City *</label>
                    <select
                      className={`form-control${errors.city ? " input-error" : ""}`}
                      {...register("city")}
                    >
                      {cities
                        .filter((c) => c !== "All")
                        .map((c) => (
                          <option key={c}>{c}</option>
                        ))}
                    </select>
                    {errors.city && (
                      <span className="field-error">{errors.city.message}</span>
                    )}
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Phone *</label>
                  <input
                    className={`form-control${errors.phone ? " input-error" : ""}`}
                    placeholder="0300-1234567"
                    {...register("phone")}
                  />
                  {errors.phone && (
                    <span className="field-error">{errors.phone.message}</span>
                  )}
                </div>
                <div className="form-group">
                  <label className="form-label">Experience *</label>
                  <input
                    className={`form-control${errors.experience ? " input-error" : ""}`}
                    placeholder="e.g. 3 yrs"
                    {...register("experience")}
                  />
                  {errors.experience && (
                    <span className="field-error">
                      {errors.experience.message}
                    </span>
                  )}
                </div>
                <div className="form-group">
                  <label className="form-label">Status</label>
                  <select className="form-control" {...register("status")}>
                    <option value="pending">Pending</option>
                    <option value="verified">Verified</option>
                    <option value="suspended">Suspended</option>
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
                  {editItem ? "Update" : "Register"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export { MaidHiringManagement };
