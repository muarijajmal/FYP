import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import z from "zod";
import { backend_Url } from "../../../../Config";
import { useEffect } from "react";

const JobSchema = z.object({
  title: z.string().min(3, "Job title must be at least 3 characters"),
  employer: z.string().min(2, "Employer name is required"),
  city: z.string().min(1, "City is required"),
  salary: z.string().min(1, "Salary is required"),
  type: z.enum(["Full-time", "Part-time", "Contract"]),
  category: z.string().min(1, "Category is required"),
  status: z.enum(["pending", "active", "closed", "rejected"]),
});

const JobManagementAdmin = () => {
  // const initialJobs = [
  //   {
  //     id: 1,
  //     title: "House Cook",
  //     employer: "Ali Raza",
  //     city: "Lahore",
  //     salary: "PKR 20,000/mo",
  //     type: "Full-time",
  //     category: "Cooking",
  //     applicants: 12,
  //     status: "active",
  //     posted: "May 1",
  //   },
  //   {
  //     id: 2,
  //     title: "Driver",
  //     employer: "Sara Ahmed",
  //     city: "Karachi",
  //     salary: "PKR 18,000/mo",
  //     type: "Full-time",
  //     category: "Transport",
  //     applicants: 8,
  //     status: "active",
  //     posted: "May 2",
  //   },
  //   {
  //     id: 3,
  //     title: "House Cleaner",
  //     employer: "Nadia Khan",
  //     city: "Islamabad",
  //     salary: "PKR 15,000/mo",
  //     type: "Part-time",
  //     category: "Cleaning",
  //     applicants: 23,
  //     status: "pending",
  //     posted: "May 3",
  //   },
  //   {
  //     id: 4,
  //     title: "Babysitter",
  //     employer: "Usman Malik",
  //     city: "Lahore",
  //     salary: "PKR 12,000/mo",
  //     type: "Part-time",
  //     category: "Childcare",
  //     applicants: 5,
  //     status: "active",
  //     posted: "May 4",
  //   },
  //   {
  //     id: 5,
  //     title: "Gardener",
  //     employer: "Hina Tariq",
  //     city: "Rawalpindi",
  //     salary: "PKR 8,000/mo",
  //     type: "Part-time",
  //     category: "Gardening",
  //     applicants: 3,
  //     status: "closed",
  //     posted: "Apr 28",
  //   },
  //   {
  //     id: 6,
  //     title: "Security Guard",
  //     employer: "Bilal Co.",
  //     city: "Faisalabad",
  //     salary: "PKR 22,000/mo",
  //     type: "Full-time",
  //     category: "Security",
  //     applicants: 15,
  //     status: "active",
  //     posted: "Apr 30",
  //   },
  //   {
  //     id: 7,
  //     title: "Personal Chef",
  //     employer: "Mehwish Hayat",
  //     city: "Karachi",
  //     salary: "PKR 35,000/mo",
  //     type: "Full-time",
  //     category: "Cooking",
  //     applicants: 7,
  //     status: "pending",
  //     posted: "May 5",
  //   },
  //   {
  //     id: 8,
  //     title: "AC Technician",
  //     employer: "Pak Tech",
  //     city: "Multan",
  //     salary: "PKR 25,000/mo",
  //     type: "Full-time",
  //     category: "Technical",
  //     applicants: 4,
  //     status: "rejected",
  //     posted: "May 6",
  //   },
  // ];

  const categories = [
    "All",
    "Cooking",
    "Transport",
    "Cleaning",
    "Childcare",
    "Gardening",
    "Security",
    "Technical",
  ];
  const statusColors = {
    active: "success",
    pending: "warning",
    closed: "info",
    rejected: "danger",
  };
  const defaults = {
    title: "",
    employer: "",
    city: "",
    salary: "",
    type: "Full-time",
    category: "Cooking",
    status: "pending",
  };
  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState("");
  const [catFilter, setCatFilter] = useState("All");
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
    resolver: zodResolver(JobSchema),
    defaultValues: defaults,
  });

  const fetchJobs = async () => {
    try {
      const token = getToken();
      if (!token) throw new errors("No auth token found");
      const res = await axios.get(`${backend_Url}/api/admin/all`, {
        headers: {
          "x-auth-token": token,
        },
      });
      console.log("Fetched jobs:", res.data);

      if (res.data.success) {
        setJobs(res.data.data);
      } else {
        console.error("Failed to fetch users:", res.data.message);
        setJobs([]);
      }
    } catch (error) {
      console.error("Error fetching users:", error);
    }
  };
  useEffect(() => {
    fetchJobs();
  }, []);

  // const filtered = jobs.filter((j) => {
  //   const ms =
  //     j.title.toLowerCase().includes(search.toLowerCase()) ||
  //     j.employer.toLowerCase().includes(search.toLowerCase());
  //   const mc = catFilter === "All" || j.category === catFilter;
  //   const mst = statusFilter === "All" || j.status === statusFilter;
  //   return ms && mc && mst;
  // });

  const openAdd = () => {
    setEditItem(null);
    reset(defaults);
    setShowModal(true);
  };
  const openEdit = (j) => {
    setEditItem(j);
    reset({
      title: j.title,
      employer: j.employer,
      city: j.city,
      salary: j.salary,
      type: j.type,
      category: j.category,
      status: j.status,
    });
    setShowModal(true);
  };

  const onSave = async (data) => {
    try {
      if (editItem) {
        const token = getToken();
        if (!token) throw new errors("No auth token found");
        const res = await axios.put(
          `${backend_Url}/api/admin/update/${editItem._id}`,
          data,
          {
            headers: {
              "x-auth-token": token,
            },
          },
        );
        setJobs([...jobs, { id: Date.now(), ...data, bookings: 0, rating: 0 }]);

        setShowModal(false);
      } else {
        const token = getToken();
        if (!token) throw new errors("No auth token found");
        const res = await axios.post(`${backend_Url}/api/admin/create`, data, {
          headers: {
            "x-auth-token": token,
          },
        });
        if (res.data.success) {
          alert("Service added successfully!");
          fetchJobs();
          setShowModal(false);
        }

        setJobs(
          jobs.map((s) => (s.id === editItem.id ? { ...s, ...data } : s)),
        );
      }
    } catch (error) {
      console.error("Error fetching users:", error);
    }
  };

  const changeStatus = (id, status) => {
    // TODO: Backend — PATCH /api/admin/jobs/:id/status
    setJobs(jobs.map((j) => (j.id === id ? { ...j, status } : j)));
  };

  const handleDelete = (id) => {
    // TODO: Backend — DELETE /api/admin/jobs/:id

    if (confirm("Delete this job?")) setJobs(jobs.filter((j) => j.id !== id));
  };
  return (
    <>
      <div className="page-header">
        <div>
          <div className="page-title">Job Management</div>
          <div className="page-subtitle">
            Manage job postings, approvals and applications
          </div>
        </div>
        <button className="btn btn-primary" onClick={openAdd}>
          + Post Job
        </button>
      </div>

      <div
        className="stats-grid"
        style={{ gridTemplateColumns: "repeat(4, 1fr)" }}
      >
        {[
          {
            label: "Total Jobs",
            value: jobs.length,
            icon: "💼",
            color: "#f59e0b",
            bg: "#fef3c7",
          },
          {
            label: "Active",
            value: jobs.filter((j) => j.status === "active").length,
            icon: "✅",
            color: "#22c55e",
            bg: "#dcfce7",
          },
          {
            label: "Pending Approval",
            value: jobs.filter((j) => j.status === "pending").length,
            icon: "⏳",
            color: "#4f6ef7",
            bg: "#e8ecff",
          },
          {
            label: "Total Applicants",
            value: jobs.reduce((a, j) => a + j.applicants, 0),
            icon: "👥",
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
            placeholder="Search jobs or employer..."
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
            <option>active</option>
            <option>pending</option>
            <option>closed</option>
            <option>rejected</option>
          </select>
          <span
            style={{
              marginLeft: "auto",
              fontSize: 12,
              color: "var(--text-muted)",
            }}
          >
            {jobs.length} jobs
          </span>
        </div>
        <table className="data-table">
          <thead>
            <tr>
              <th>Job Title</th>
              <th>Employer</th>
              <th>City</th>
              <th>Salary</th>
              <th>Type</th>
              <th>Applicants</th>
              <th>Status</th>
              <th>Posted</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {jobs.map((j) => (
              <tr key={j.id}>
                <td>
                  <span style={{ fontWeight: 600 }}>{j.title}</span>
                </td>
                <td>{j.employer}</td>
                <td>{j.city}</td>
                <td>{j.salary}</td>
                <td>
                  <span
                    className={`badge ${j.type === "Full-time" ? "badge-primary" : "badge-purple"}`}
                  >
                    {j.type}
                  </span>
                </td>
                <td>
                  <span style={{ fontWeight: 600, color: "var(--primary)" }}>
                    {j.applicants}
                  </span>
                </td>
                <td>
                  <span className={`badge badge-${statusColors[j.status]}`}>
                    {j.status}
                  </span>
                </td>
                <td> {new Date(j.createdAt).toISOString().split("T")[0]}</td>
                <td>
                  <div className="table-actions">
                    {j.status === "pending" && (
                      <>
                        <button
                          className="btn btn-sm btn-success"
                          onClick={() => changeStatus(j.id, "active")}
                        >
                          Approve
                        </button>
                        <button
                          className="btn btn-sm btn-danger"
                          onClick={() => changeStatus(j.id, "rejected")}
                        >
                          Reject
                        </button>
                      </>
                    )}
                    {j.status === "active" && (
                      <button
                        className="btn btn-sm btn-secondary"
                        onClick={() => changeStatus(j.id, "closed")}
                      >
                        Close
                      </button>
                    )}
                    <button
                      className="icon-btn edit"
                      onClick={() => openEdit(j)}
                    >
                      ✏️
                    </button>
                    <button
                      className="icon-btn delete"
                      onClick={() => handleDelete(j.id)}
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
            Showing {jobs.length} of {jobs.length} jobs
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
                {editItem ? "Edit Job" : "Post New Job"}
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
                  <label className="form-label">Job Title *</label>
                  <input
                    className={`form-control${errors.title ? " input-error" : ""}`}
                    placeholder="e.g. House Cook"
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
                    <label className="form-label">Employer *</label>
                    <input
                      className={`form-control${errors.employer ? " input-error" : ""}`}
                      {...register("employer")}
                    />
                    {errors.employer && (
                      <span className="field-error">
                        {errors.employer.message}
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
                    <label className="form-label">Salary *</label>
                    <input
                      className={`form-control${errors.salary ? " input-error" : ""}`}
                      placeholder="PKR 20,000/mo"
                      {...register("salary")}
                    />
                    {errors.salary && (
                      <span className="field-error">
                        {errors.salary.message}
                      </span>
                    )}
                  </div>
                  <div className="form-group">
                    <label className="form-label">Type</label>
                    <select className="form-control" {...register("type")}>
                      <option>Full-time</option>
                      <option>Part-time</option>
                      <option>Contract</option>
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
                    <label className="form-label">Status</label>
                    <select className="form-control" {...register("status")}>
                      <option>pending</option>
                      <option>active</option>
                      <option>closed</option>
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
                  {editItem ? "Update" : "Post Job"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export { JobManagementAdmin };
