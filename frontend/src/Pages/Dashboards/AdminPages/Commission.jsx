import React, { useState } from "react";

const Commission = () => {
  // const initialCommissions = [
  //   {
  //     id: 1,
  //     agent: "Tariq Mehmood",
  //     type: "Referral",
  //     source: "Maid Hiring #204",
  //     amount: 1500,
  //     rate: "10%",
  //     status: "pending",
  //     earned: "May 8, 2024",
  //   },
  //   {
  //     id: 2,
  //     agent: "Amna Butt",
  //     type: "Service Fee",
  //     source: "Job Placement #105",
  //     amount: 2200,
  //     rate: "8%",
  //     status: "paid",
  //     earned: "May 7, 2024",
  //   },
  //   {
  //     id: 3,
  //     agent: "Kamran Malik",
  //     type: "Referral",
  //     source: "Training Enrollment #89",
  //     amount: 750,
  //     rate: "5%",
  //     status: "paid",
  //     earned: "May 6, 2024",
  //   },
  //   {
  //     id: 4,
  //     agent: "Sobia Akhtar",
  //     type: "Service Fee",
  //     source: "Cook Booking #312",
  //     amount: 3200,
  //     rate: "8%",
  //     status: "pending",
  //     earned: "May 6, 2024",
  //   },
  //   {
  //     id: 5,
  //     agent: "Bilal Haider",
  //     type: "Marketplace",
  //     source: "Product Sale #67",
  //     amount: 900,
  //     rate: "12%",
  //     status: "paid",
  //     earned: "May 5, 2024",
  //   },
  //   {
  //     id: 6,
  //     agent: "Tariq Mehmood",
  //     type: "Referral",
  //     source: "User Signup Bonus #44",
  //     amount: 500,
  //     rate: "flat",
  //     status: "paid",
  //     earned: "May 4, 2024",
  //   },
  //   {
  //     id: 7,
  //     agent: "Nadia Farooq",
  //     type: "Service Fee",
  //     source: "Driver Booking #201",
  //     amount: 1800,
  //     rate: "8%",
  //     status: "pending",
  //     earned: "May 3, 2024",
  //   },
  //   {
  //     id: 8,
  //     agent: "Raza Ali",
  //     type: "Marketplace",
  //     source: "Product Sale #58",
  //     amount: 650,
  //     rate: "12%",
  //     status: "paid",
  //     earned: "May 2, 2024",
  //   },
  // ];

  const commissionRules = [
    {
      type: "Service Booking",
      rate: "8%",
      description: "On each service booked through platform",
    },
    {
      type: "Referral Bonus",
      rate: "10%",
      description: "For referring new employers/candidates",
    },
    {
      type: "Marketplace Sale",
      rate: "12%",
      description: "On each product sold in marketplace",
    },
    {
      type: "Training Enrollment",
      rate: "5%",
      description: "For enrolling users in paid training",
    },
    {
      type: "Signup Bonus",
      rate: "PKR 500 flat",
      description: "One-time bonus per verified user signup",
    },
  ];

  const statusColors = { pending: "warning", paid: "success" };

  const [commissions, setCommissions] = useState([]);
  const [statusFilter, setStatusFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [showRules, setShowRules] = useState(false);
  const [activeTab, setActiveTab] = useState("transactions");

  const filtered = commissions.filter((c) => {
    const ms = c.agent.toLowerCase().includes(search.toLowerCase());
    const mst = statusFilter === "All" || c.status === statusFilter;
    return ms && mst;
  });

  const totalPending = commissions
    .filter((c) => c.status === "pending")
    .reduce((a, c) => a + c.amount, 0);
  const totalPaid = commissions
    .filter((c) => c.status === "paid")
    .reduce((a, c) => a + c.amount, 0);

  const handleDisburse = (id) => {
    // TODO: Backend — PATCH /api/admin/commission/:id/disburse
    setCommissions(
      commissions.map((c) => (c.id === id ? { ...c, status: "paid" } : c)),
    );
  };

  const disburseAll = () => {
    // TODO: Backend — POST /api/admin/commission/disburse-all (batch disburse all pending)
    if (
      confirm(
        `Disburse all pending commissions (PKR ${totalPending.toLocaleString()})?`,
      )
    ) {
      setCommissions(commissions.map((c) => ({ ...c, status: "paid" })));
    }
  };

  return (
    <>
      <div className="page-header">
        <div>
          <div className="page-title">Commission Management</div>
          <div className="page-subtitle">
            Track agent commissions, rules and disbursements
          </div>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <button
            className="btn btn-secondary"
            onClick={() => setShowRules(!showRules)}
          >
            ⚙ Commission Rules
          </button>
          {totalPending > 0 && (
            <button className="btn btn-primary" onClick={disburseAll}>
              Disburse All Pending
            </button>
          )}
        </div>
      </div>

      <div
        className="stats-grid"
        style={{ gridTemplateColumns: "repeat(4, 1fr)" }}
      >
        {[
          {
            label: "Total Earned",
            value: `PKR ${(totalPending + totalPaid).toLocaleString()}`,
            icon: "💰",
            color: "#22c55e",
            bg: "#dcfce7",
          },
          {
            label: "Paid Out",
            value: `PKR ${totalPaid.toLocaleString()}`,
            icon: "✅",
            color: "#4f6ef7",
            bg: "#e8ecff",
          },
          {
            label: "Pending",
            value: `PKR ${totalPending.toLocaleString()}`,
            icon: "⏳",
            color: "#f59e0b",
            bg: "#fef3c7",
          },
          {
            label: "Active Agents",
            value: [...new Set(commissions.map((c) => c.agent))].length,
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

      {showRules && (
        <div className="card" style={{ marginBottom: 20 }}>
          <div className="card-header">
            <span className="card-title">Commission Rules</span>
            {/* TODO: Backend — PUT /api/admin/commission/rules to update rates */}
            <button className="btn btn-sm btn-primary">Edit Rules</button>
          </div>
          <table className="data-table">
            <thead>
              <tr>
                <th>Commission Type</th>
                <th>Rate</th>
                <th>Description</th>
              </tr>
            </thead>
            <tbody>
              {commissionRules.map((r, i) => (
                <tr key={i}>
                  <td style={{ fontWeight: 600 }}>{r.type}</td>
                  <td>
                    <span className="badge badge-success">{r.rate}</span>
                  </td>
                  <td>{r.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div className="table-container">
        <div className="filters-bar">
          <input
            className="search-input"
            placeholder="Search agent..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select
            className="select-filter"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option>All</option>
            <option>pending</option>
            <option>paid</option>
          </select>
          <span
            style={{
              marginLeft: "auto",
              fontSize: 12,
              color: "var(--text-muted)",
            }}
          >
            {filtered.length} records
          </span>
        </div>
        <table className="data-table">
          <thead>
            <tr>
              <th>Agent Name</th>
              <th>Commission Type</th>
              <th>Source</th>
              <th>Rate</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Earned On</th>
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
                      style={{ background: "var(--orange)" }}
                    >
                      {c.agent[0]}
                    </div>
                    <span style={{ fontWeight: 600 }}>{c.agent}</span>
                  </div>
                </td>
                <td>
                  <span className="badge badge-info">{c.type}</span>
                </td>
                <td style={{ fontSize: 12, color: "var(--text-muted)" }}>
                  {c.source}
                </td>
                <td>
                  <span style={{ fontWeight: 600, color: "var(--success)" }}>
                    {c.rate}
                  </span>
                </td>
                <td style={{ fontWeight: 700 }}>
                  PKR {c.amount.toLocaleString()}
                </td>
                <td>
                  <span className={`badge badge-${statusColors[c.status]}`}>
                    {c.status}
                  </span>
                </td>
                <td>{c.earned}</td>
                <td>
                  <div className="table-actions">
                    {c.status === "pending" && (
                      <button
                        className="btn btn-sm btn-success"
                        onClick={() => handleDisburse(c.id)}
                      >
                        Disburse
                      </button>
                    )}
                    <button className="icon-btn view">👁</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="pagination">
          <span>
            Showing {filtered.length} of {commissions.length} records
          </span>
          <div className="pagination-pages">
            <button className="page-btn active">1</button>
            <button className="page-btn">2</button>
          </div>
        </div>
      </div>
    </>
  );
};

export { Commission };
