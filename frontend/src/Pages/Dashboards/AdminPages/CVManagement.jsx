import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import z from "zod";
import { backend_Url } from "../../../../Config";

const CVSchema = z.object({
  name: z.string().min(3, "Full name must be at least 3 characters"),
  profession: z.string().min(1, "Profession is required"),
  experience: z.string().min(1, "Experience is required"),
  city: z.string().min(1, "City is required"),
  education: z.enum(["Primary", "Matric", "Intermediate", "Bachelor"]),
  status: z.enum(["pending", "approved", "rejected"]),
});

const CVManagement = () => {
  // const initialCVs = [
  //   {
  //     id: 1,
  //     name: "Ahmed Raza",
  //     profession: "Cook",
  //     experience: "5 yrs",
  //     city: "Lahore",
  //     education: "Matric",
  //     skills: ["Cooking", "Baking"],
  //     status: "approved",
  //     downloads: 12,
  //     submitted: "May 1",
  //   },
  //   {
  //     id: 2,
  //     name: "Fatima Bibi",
  //     profession: "House Maid",
  //     experience: "8 yrs",
  //     city: "Karachi",
  //     education: "Primary",
  //     skills: ["Cleaning", "Ironing"],
  //     status: "approved",
  //     downloads: 8,
  //     submitted: "Apr 28",
  //   },
  //   {
  //     id: 3,
  //     name: "Bilal Ahmed",
  //     profession: "Driver",
  //     experience: "10 yrs",
  //     city: "Islamabad",
  //     education: "Matric",
  //     skills: ["Driving", "Navigation"],
  //     status: "pending",
  //     downloads: 0,
  //     submitted: "May 4",
  //   },
  //   {
  //     id: 4,
  //     name: "Sara Khan",
  //     profession: "Babysitter",
  //     experience: "3 yrs",
  //     city: "Lahore",
  //     education: "Intermediate",
  //     skills: ["Childcare", "Teaching"],
  //     status: "pending",
  //     downloads: 0,
  //     submitted: "May 5",
  //   },
  //   {
  //     id: 5,
  //     name: "Tariq Mehmood",
  //     profession: "Gardener",
  //     experience: "6 yrs",
  //     city: "Rawalpindi",
  //     education: "Primary",
  //     skills: ["Gardening", "Planting"],
  //     status: "approved",
  //     downloads: 5,
  //     submitted: "Apr 20",
  //   },
  //   {
  //     id: 6,
  //     name: "Nadia Hussain",
  //     profession: "Cook",
  //     experience: "4 yrs",
  //     city: "Faisalabad",
  //     education: "Matric",
  //     skills: ["Cooking", "Cleaning"],
  //     status: "rejected",
  //     downloads: 0,
  //     submitted: "May 3",
  //   },
  //   {
  //     id: 7,
  //     name: "Kamran Ali",
  //     profession: "Security Guard",
  //     experience: "7 yrs",
  //     city: "Peshawar",
  //     education: "Matric",
  //     skills: ["Security", "Surveillance"],
  //     status: "approved",
  //     downloads: 3,
  //     submitted: "Apr 15",
  //   },
  // ];

  const professions = [
    "All",
    "Cook",
    "House Maid",
    "Driver",
    "Babysitter",
    "Gardener",
    "Security Guard",
  ];
  const statusColors = {
    approved: "success",
    pending: "warning",
    rejected: "danger",
  };
  const defaults = {
    name: "",
    profession: "Cook",
    experience: "",
    city: "",
    education: "Matric",
    status: "pending",
  };

  const [cvs, setCVs] = useState([]);
  const [search, setSearch] = useState("");
  const [profFilter, setProfFilter] = useState("All");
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
    resolver: zodResolver(CVSchema),
    defaultValues: defaults,
  });

  const fetchCVs = async () => {
    try {
      const token = getToken();

      if (!token) {
        alert("You must be logged in to view services.");
        return;
      }

      const res = await axios.get(`${backend_Url}/api/cv/cvs`, {
        headers: { "x-auth-token": token },
      });

      console.log(res.data);

      if (res.data.success) {
        setCVs(res.data.data);
      } else {
        console.error("Failed to fetch users:", res.data.message);
        setCVs([]);
      }
    } catch (error) {
      console.error("Fetch services error:", error.response || error.message);
      alert("Failed to fetch services. Please try again.");
    }
  };

  useEffect(() => {
    fetchCVs();
  }, []);

  // const filtered = cvs.filter((c) => {
  //   const ms = c.name.toLowerCase().includes(search.toLowerCase());
  //   const mp = profFilter === "All" || c.profession === profFilter;
  //   const mst = statusFilter === "All" || c.status === statusFilter;
  //   return ms && mp && mst;
  // });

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
      experience: c.experience,
      city: c.city,
      education: c.education,
      status: c.status,
    });
    setShowModal(true);
  };

  const handleApprove = (id) => {
    // TODO: Backend — PATCH /api/admin/cv/:id/approve
    setCVs(cvs.map((c) => (c.id === id ? { ...c, status: "approved" } : c)));
  };

  const handleReject = (id) => {
    // TODO: Backend — PATCH /api/admin/cv/:id { status: "rejected" }
    setCVs(cvs.map((c) => (c.id === id ? { ...c, status: "rejected" } : c)));
  };

  const handleDelete = (id) => {
    // TODO: Backend — DELETE /api/admin/cv/:id
    if (confirm("Delete this CV?")) setCVs(cvs.filter((c) => c.id !== id));
  };

  const onSave = (data) => {
    if (editItem) {
      // TODO: Backend — PUT /api/admin/cv/:editItem.id
      setCVs(cvs.map((c) => (c.id === editItem.id ? { ...c, ...data } : c)));
    } else {
      // TODO: Backend — POST /api/admin/cv
      setCVs([
        ...cvs,
        {
          id: Date.now(),
          ...data,
          skills: [],
          downloads: 0,
          submitted: "May 8",
        },
      ]);
    }
    setShowModal(false);
  };
  return (
    <>
      <div className="page-header">
        <div>
          <div className="page-title">CV Management</div>
          <div className="page-subtitle">
            Review, approve and manage candidate CVs
          </div>
        </div>
        <button className="btn btn-primary" onClick={openAdd}>
          + Add CV
        </button>
      </div>

      <div
        className="stats-grid"
        style={{ gridTemplateColumns: "repeat(4, 1fr)" }}
      >
        {[
          {
            label: "Total CVs",
            value: cvs.length,
            icon: "📄",
            color: "#4f6ef7",
            bg: "#e8ecff",
          },
          {
            label: "Approved",
            value: cvs.filter((c) => c.status === "approved").length,
            icon: "✅",
            color: "#22c55e",
            bg: "#dcfce7",
          },
          {
            label: "Pending Review",
            value: cvs.filter((c) => c.status === "pending").length,
            icon: "⏳",
            color: "#f59e0b",
            bg: "#fef3c7",
          },
          {
            label: "Total Downloads",
            value: cvs.reduce((a, c) => a + c.downloadCount, 0),
            icon: "⬇️",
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
            <option>approved</option>
            <option>pending</option>
            <option>rejected</option>
          </select>
        </div>
        <table className="data-table">
          <thead>
            <tr>
              <th>Candidate</th>
              <th>Profession</th>
              <th>Experience</th>
              <th>City</th>
              <th>Education</th>
              <th>Skills</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {cvs.map((c) => (
              <tr key={c.id}>
                <td>
                  <div
                    style={{ display: "flex", alignItems: "center", gap: 8 }}
                  >
                    <div
                      className="avatar"
                      style={{ background: "var(--purple)" }}
                    >
                      {c.personalInfo?.fullName.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <div style={{ fontWeight: 600 }}>
                        {c.personalInfo?.fullName}
                      </div>
                      <div style={{ fontSize: 11, color: "var(--text-muted)" }}>
                        Submitted: {c.submitted}
                      </div>
                    </div>
                  </div>
                </td>
                <td>{c.certifications?.[0].name.toUpperCase()}</td>
                <td>{c.experience?.[0].description.toUpperCase()}</td>
                <td>{c.personalInfo?.address.toUpperCase()}</td>
                <td>{c.education?.[0].degree.toUpperCase()}</td>
                {/* <td>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 3 }}>
                    {c.skills.map((sk, i) => (
                      <span
                        key={i}
                        className="badge badge-purple"
                        style={{ fontSize: 10 }}
                      >
                        {sk}
                      </span>
                    ))}
                  </div>
                </td> */}

                <td>{c.skills.toUpperCase()}</td>

                <td>
                  <span className={`badge badge-${statusColors[c.status]}`}>
                    {c.status}
                  </span>
                </td>
                <td>
                  <div className="table-actions">
                    {c.status === "pending" && (
                      <>
                        <button
                          className="btn btn-sm btn-success"
                          onClick={() => handleApprove(c.id)}
                        >
                          Approve
                        </button>
                        <button
                          className="btn btn-sm btn-danger"
                          onClick={() => handleReject(c.id)}
                        >
                          Reject
                        </button>
                      </>
                    )}
                    {/* <button
                      className="icon-btn view"
                      onClick={() => alert(`Downloading CV for ${c.name}...`)}
                    >
                      ⬇️
                    </button> */}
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
            Showing {cvs.length} of {cvs.length} CVs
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
                {editItem ? "Edit CV" : "Add CV"}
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
                </div>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: 12,
                  }}
                >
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
                  <div className="form-group">
                    <label className="form-label">Education</label>
                    <select className="form-control" {...register("education")}>
                      <option>Primary</option>
                      <option>Matric</option>
                      <option>Intermediate</option>
                      <option>Bachelor</option>
                    </select>
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Status</label>
                  <select className="form-control" {...register("status")}>
                    <option>pending</option>
                    <option>approved</option>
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
                  {editItem ? "Update" : "Save CV"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export { CVManagement };
