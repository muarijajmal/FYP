import { zodResolver } from "@hookform/resolvers/zod";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import z from "zod";


const CandidateSchema = z.object({
  name: z.string().min(3, "Full name must be at least 3 characters"),
  profession: z.string().min(1, "Profession is required"),
  city: z.string().min(1, "City is required"),
  experience: z.string().min(1, "Experience is required"),
  appliedFor: z.string().min(3, "Applied-for job/employer is required"),
  salary: z.string().min(1, "Expected salary is required"),
  status: z.enum(["applied", "shortlisted", "hired", "rejected"]),
});
const CandidateHiring = () => {
  const initialCandidates = [
    {
      id: 1,
      name: "Ahmed Raza",
      profession: "Cook",
      city: "Lahore",
      experience: "5 yrs",
      appliedFor: "House Cook - Ali Raza",
      salary: "PKR 20,000",
      status: "shortlisted",
      applied: "May 1",
    },
    {
      id: 2,
      name: "Bilal Mehmood",
      profession: "Driver",
      city: "Karachi",
      experience: "8 yrs",
      appliedFor: "Driver - Sara Ahmed",
      salary: "PKR 18,000",
      status: "hired",
      applied: "Apr 28",
    },
    {
      id: 3,
      name: "Nasim Khan",
      profession: "Security Guard",
      city: "Islamabad",
      experience: "10 yrs",
      appliedFor: "Security - Bilal Co.",
      salary: "PKR 22,000",
      status: "applied",
      applied: "May 4",
    },
    {
      id: 4,
      name: "Waqar Ali",
      profession: "Gardener",
      city: "Rawalpindi",
      experience: "6 yrs",
      appliedFor: "Gardener - Hina Tariq",
      salary: "PKR 8,000",
      status: "rejected",
      applied: "Apr 30",
    },
    {
      id: 5,
      name: "Zubair Ahmed",
      profession: "Cook",
      city: "Faisalabad",
      experience: "3 yrs",
      appliedFor: "Personal Chef - Mehwish",
      salary: "PKR 35,000",
      status: "applied",
      applied: "May 5",
    },
    {
      id: 6,
      name: "Rashid Hussain",
      profession: "Electrician",
      city: "Lahore",
      experience: "7 yrs",
      appliedFor: "AC Technician - Pak Tech",
      salary: "PKR 25,000",
      status: "shortlisted",
      applied: "May 3",
    },
    {
      id: 7,
      name: "Arif Nawaz",
      profession: "Driver",
      city: "Multan",
      experience: "12 yrs",
      appliedFor: "Driver - Nadia Khan",
      salary: "PKR 20,000",
      status: "applied",
      applied: "May 6",
    },
  ];

  const statusColors = {
    applied: "primary",
    shortlisted: "warning",
    hired: "success",
    rejected: "danger",
  };
  const professions = [
    "All",
    "Cook",
    "Driver",
    "Security Guard",
    "Gardener",
    "Electrician",
    "Cleaner",
    "Babysitter",
  ];
  const defaults = {
    name: "",
    profession: "Cook",
    city: "",
    experience: "",
    appliedFor: "",
    salary: "",
    status: "applied",
  };

  const [candidates, setCandidates] = useState(initialCandidates);
  const [search, setSearch] = useState("");
  const [profFilter, setProfFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [editItem, setEditItem] = useState(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(CandidateSchema),
    defaultValues: defaults,
  });

  const filtered = candidates.filter((c) => {
    const ms =
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.appliedFor.toLowerCase().includes(search.toLowerCase());
    const mp = profFilter === "All" || c.profession === profFilter;
    const mst = statusFilter === "All" || c.status === statusFilter;
    return ms && mp && mst;
  });

  const openAdd = () => {
    setEditItem(null);
    reset(defaults);
    setShowModal(true);
  };
  const openEdit = (c) => {
    setEditItem(c);
    reset({
      name: c.name,
      profession: c.profession,
      city: c.city,
      experience: c.experience,
      appliedFor: c.appliedFor,
      salary: c.salary,
      status: c.status,
    });
    setShowModal(true);
  };

  const changeStatus = (id, status) => {
    // TODO: Backend — PATCH /api/admin/candidates/:id/{ shortlist | hire | reject }
    setCandidates(candidates.map((c) => (c.id === id ? { ...c, status } : c)));
  };

  const handleDelete = (id) => {
    // TODO: Backend — DELETE /api/admin/candidates/:id
    if (confirm("Remove this candidate?"))
      setCandidates(candidates.filter((c) => c.id !== id));
  };

  const onSave = (data) => {
    if (editItem) {
      // TODO: Backend — PUT /api/admin/candidates/:editItem.id
      setCandidates(
        candidates.map((c) => (c.id === editItem.id ? { ...c, ...data } : c)),
      );
    } else {
      // TODO: Backend — POST /api/admin/candidates
      setCandidates([
        ...candidates,
        { id: Date.now(), ...data, applied: "May 8" },
      ]);
    }
    setShowModal(false);
  };
  return (
    <>
      <div className="page-header">
        <div>
          <div className="page-title">Candidate Hiring</div>
          <div className="page-subtitle">
            Manage all candidate applications and hiring pipeline
          </div>
        </div>
        <button className="btn btn-primary" onClick={openAdd}>
          + Add Candidate
        </button>
      </div>

      <div
        className="stats-grid"
        style={{ gridTemplateColumns: "repeat(4, 1fr)" }}
      >
        {[
          {
            label: "Total Applicants",
            value: candidates.length,
            icon: "🤝",
            color: "#4f6ef7",
            bg: "#e8ecff",
          },
          {
            label: "Shortlisted",
            value: candidates.filter((c) => c.status === "shortlisted").length,
            icon: "⭐",
            color: "#f59e0b",
            bg: "#fef3c7",
          },
          {
            label: "Hired",
            value: candidates.filter((c) => c.status === "hired").length,
            icon: "✅",
            color: "#22c55e",
            bg: "#dcfce7",
          },
          {
            label: "Rejected",
            value: candidates.filter((c) => c.status === "rejected").length,
            icon: "❌",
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
            placeholder="Search candidates..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select
            className="select-filter"
            value={profFilter}
            onChange={(e) => setProfFilter(e.target.value)}
          >
            {professions.map((p) => (
              <option key={p}>{p}</option>
            ))}
          </select>
          <select
            className="select-filter"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option>All</option>
            <option>applied</option>
            <option>shortlisted</option>
            <option>hired</option>
            <option>rejected</option>
          </select>
          <span
            style={{
              marginLeft: "auto",
              fontSize: 12,
              color: "var(--text-muted)",
            }}
          >
            {filtered.length} candidates
          </span>
        </div>
        <table className="data-table">
          <thead>
            <tr>
              <th>Candidate</th>
              <th>Profession</th>
              <th>Applied For</th>
              <th>Experience</th>
              <th>Expected Salary</th>
              <th>Applied</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((c) => (
              <tr key={c.id}>
                <td>
                  <div
                    style={{ display: "flex", alignItems: "center", gap: 8 }}
                  >
                    <div
                      className="avatar"
                      style={{ background: "var(--success)" }}
                    >
                      {c.name[0]}
                    </div>
                    <div>
                      <div style={{ fontWeight: 600 }}>{c.name}</div>
                      <div style={{ fontSize: 11, color: "var(--text-muted)" }}>
                        {c.city}
                      </div>
                    </div>
                  </div>
                </td>
                <td>{c.profession}</td>
                <td
                  style={{
                    maxWidth: 180,
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                    fontSize: 12,
                  }}
                >
                  {c.appliedFor}
                </td>
                <td>{c.experience}</td>
                <td style={{ fontWeight: 600 }}>{c.salary}</td>
                <td>{c.applied}</td>
                <td>
                  <span className={`badge badge-${statusColors[c.status]}`}>
                    {c.status}
                  </span>
                </td>
                <td>
                  <div className="table-actions">
                    {c.status === "applied" && (
                      <>
                        <button
                          className="btn btn-sm btn-secondary"
                          onClick={() => changeStatus(c.id, "shortlisted")}
                        >
                          Shortlist
                        </button>
                        <button
                          className="btn btn-sm btn-danger"
                          onClick={() => changeStatus(c.id, "rejected")}
                        >
                          Reject
                        </button>
                      </>
                    )}
                    {c.status === "shortlisted" && (
                      <button
                        className="btn btn-sm btn-success"
                        onClick={() => changeStatus(c.id, "hired")}
                      >
                        Hire
                      </button>
                    )}
                    <button
                      className="icon-btn edit"
                      onClick={() => openEdit(c)}
                    >
                      ✏️
                    </button>
                    <button
                      className="icon-btn delete"
                      onClick={() => handleDelete(c.id)}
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
            Showing {filtered.length} of {candidates.length} candidates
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
                {editItem ? "Edit Candidate" : "Add Candidate"}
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
                    <label className="form-label">Profession *</label>
                    <select
                      className={`form-control${errors.profession ? " input-error" : ""}`}
                      {...register("profession")}
                    >
                      {professions
                        .filter((p) => p !== "All")
                        .map((p) => (
                          <option key={p}>{p}</option>
                        ))}
                    </select>
                    {errors.profession && (
                      <span className="field-error">
                        {errors.profession.message}
                      </span>
                    )}
                  </div>
                  <div className="form-group">
                    <label className="form-label">City *</label>
                    <input
                      className={`form-control${errors.city ? " input-error" : ""}`}
                      {...register("city")}
                    />
                    {errors.city && (
                      <span className="field-error">{errors.city.message}</span>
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
                    <label className="form-label">Experience *</label>
                    <input
                      className={`form-control${errors.experience ? " input-error" : ""}`}
                      placeholder="e.g. 5 yrs"
                      {...register("experience")}
                    />
                    {errors.experience && (
                      <span className="field-error">
                        {errors.experience.message}
                      </span>
                    )}
                  </div>
                  <div className="form-group">
                    <label className="form-label">Expected Salary *</label>
                    <input
                      className={`form-control${errors.salary ? " input-error" : ""}`}
                      placeholder="PKR 20,000"
                      {...register("salary")}
                    />
                    {errors.salary && (
                      <span className="field-error">
                        {errors.salary.message}
                      </span>
                    )}
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Applied For *</label>
                  <input
                    className={`form-control${errors.appliedFor ? " input-error" : ""}`}
                    placeholder="Job title - Employer name"
                    {...register("appliedFor")}
                  />
                  {errors.appliedFor && (
                    <span className="field-error">
                      {errors.appliedFor.message}
                    </span>
                  )}
                </div>
                <div className="form-group">
                  <label className="form-label">Status</label>
                  <select className="form-control" {...register("status")}>
                    <option>applied</option>
                    <option>shortlisted</option>
                    <option>hired</option>
                    <option>rejected</option>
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
                  {editItem ? "Update" : "Add"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export { CandidateHiring };
