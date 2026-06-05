import React, { useState } from "react";

const Payments = () => {
  // const initialPayments = [
  //   {
  //     id: "PAY-1042",
  //     user: "Ahmed Ali",
  //     service: "House Cook Hiring",
  //     amount: 5500,
  //     method: "EasyPaisa",
  //     type: "service",
  //     status: "completed",
  //     date: "May 8, 2024",
  //   },
  //   {
  //     id: "PAY-1041",
  //     user: "Sara Khan",
  //     service: "Babysitter Booking",
  //     amount: 3000,
  //     method: "Bank Transfer",
  //     type: "service",
  //     status: "completed",
  //     date: "May 8, 2024",
  //   },
  //   {
  //     id: "PAY-1040",
  //     user: "Nadia Hussain",
  //     service: "Cleaning Kit Purchase",
  //     amount: 2500,
  //     method: "JazzCash",
  //     type: "marketplace",
  //     status: "pending",
  //     date: "May 7, 2024",
  //   },
  //   {
  //     id: "PAY-1039",
  //     user: "Bilal Ahmed",
  //     service: "Driver Hiring",
  //     amount: 4000,
  //     method: "Credit Card",
  //     type: "service",
  //     status: "completed",
  //     date: "May 7, 2024",
  //   },
  //   {
  //     id: "PAY-1038",
  //     user: "Hina Malik",
  //     service: "Cook Uniform",
  //     amount: 3200,
  //     method: "EasyPaisa",
  //     type: "marketplace",
  //     status: "refunded",
  //     date: "May 6, 2024",
  //   },
  //   {
  //     id: "PAY-1037",
  //     user: "Tariq Mehmood",
  //     service: "Training Module",
  //     amount: 1500,
  //     method: "JazzCash",
  //     type: "training",
  //     status: "completed",
  //     date: "May 6, 2024",
  //   },
  //   {
  //     id: "PAY-1036",
  //     user: "Amna Shaheen",
  //     service: "Gardener Hiring",
  //     amount: 2000,
  //     method: "Bank Transfer",
  //     type: "service",
  //     status: "failed",
  //     date: "May 5, 2024",
  //   },
  //   {
  //     id: "PAY-1035",
  //     user: "Kamran Ali",
  //     service: "Security Guard",
  //     amount: 22000,
  //     method: "Bank Transfer",
  //     type: "service",
  //     status: "completed",
  //     date: "May 5, 2024",
  //   },
  //   {
  //     id: "PAY-1034",
  //     user: "Maria Aslam",
  //     service: "CV Upload Premium",
  //     amount: 500,
  //     method: "JazzCash",
  //     type: "cv",
  //     status: "pending",
  //     date: "May 4, 2024",
  //   },
  //   {
  //     id: "PAY-1033",
  //     user: "Usman Tariq",
  //     service: "Advanced Cooking Course",
  //     amount: 2500,
  //     method: "EasyPaisa",
  //     type: "training",
  //     status: "completed",
  //     date: "May 3, 2024",
  //   },
  // ];

  const statusColors = {
    completed: "success",
    pending: "warning",
    refunded: "info",
    failed: "danger",
  };
  const typeColors = {
    service: "primary",
    marketplace: "purple",
    training: "orange",
    cv: "info",
  };
  const [payments, setPayments] = useState([]);
  const [statusFilter, setStatusFilter] = useState("All");
  const [typeFilter, setTypeFilter] = useState("All");
  const [search, setSearch] = useState("");

  const filtered = payments.filter((p) => {
    const ms =
      p.user.toLowerCase().includes(search.toLowerCase()) ||
      p.id.toLowerCase().includes(search.toLowerCase());
    const mst = statusFilter === "All" || p.status === statusFilter;
    const mt = typeFilter === "All" || p.type === typeFilter;
    return ms && mst && mt;
  });

  const totalRevenue = payments
    .filter((p) => p.status === "completed")
    .reduce((a, p) => a + p.amount, 0);
  const totalPending = payments
    .filter((p) => p.status === "pending")
    .reduce((a, p) => a + p.amount, 0);
  const totalRefunded = payments
    .filter((p) => p.status === "refunded")
    .reduce((a, p) => a + p.amount, 0);

  const handleRefund = (id) => {
    // TODO: Backend — PATCH /api/admin/payments/:id/refund
    if (confirm("Process refund for this payment?")) {
      setPayments(
        payments.map((p) => (p.id === id ? { ...p, status: "refunded" } : p)),
      );
    }
  };

  const handleApprove = (id) => {
    // TODO: Backend — PATCH /api/admin/payments/:id/approve
    setPayments(
      payments.map((p) => (p.id === id ? { ...p, status: "completed" } : p)),
    );
  };

  return (
    <>
      <div className="page-header">
        <div>
          <div className="page-title">Payment Management</div>
          <div className="page-subtitle">
            Track all transactions, refunds and payment statuses
          </div>
        </div>
        <button
          className="btn btn-secondary"
          onClick={() =>
            alert(
              "TODO: Export payments CSV — Backend: GET /api/admin/payments/export",
            )
          }
        >
          ⬇ Export CSV
        </button>
      </div>

      <div
        className="stats-grid"
        style={{ gridTemplateColumns: "repeat(4, 1fr)" }}
      >
        {[
          {
            label: "Total Revenue",
            value: `PKR ${totalRevenue.toLocaleString()}`,
            icon: "💰",
            color: "#22c55e",
            bg: "#dcfce7",
          },
          {
            label: "Pending",
            value: `PKR ${totalPending.toLocaleString()}`,
            icon: "⏳",
            color: "#f59e0b",
            bg: "#fef3c7",
          },
          {
            label: "Refunded",
            value: `PKR ${totalRefunded.toLocaleString()}`,
            icon: "↩",
            color: "#06b6d4",
            bg: "#cffafe",
          },
          {
            label: "Transactions",
            value: payments.length,
            icon: "💳",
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
            placeholder="Search by user or ID..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select
            className="select-filter"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option>All</option>
            <option>completed</option>
            <option>pending</option>
            <option>refunded</option>
            <option>failed</option>
          </select>
          <select
            className="select-filter"
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
          >
            <option>All</option>
            <option>service</option>
            <option>marketplace</option>
            <option>training</option>
            <option>cv</option>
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
              <th>Payment ID</th>
              <th>User</th>
              <th>Service/Item</th>
              <th>Amount</th>
              <th>Method</th>
              <th>Type</th>
              <th>Status</th>
              <th>Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((p) => (
              <tr key={p.id}>
                <td>
                  <span
                    style={{
                      fontWeight: 700,
                      color: "var(--primary)",
                      fontSize: 12,
                    }}
                  >
                    {p.id}
                  </span>
                </td>
                <td>{p.user}</td>
                <td
                  style={{
                    maxWidth: 180,
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                  }}
                >
                  {p.service}
                </td>
                <td style={{ fontWeight: 700 }}>
                  PKR {p.amount.toLocaleString()}
                </td>
                <td>{p.method}</td>
                <td>
                  <span className={`badge badge-${typeColors[p.type]}`}>
                    {p.type}
                  </span>
                </td>
                <td>
                  <span className={`badge badge-${statusColors[p.status]}`}>
                    {p.status}
                  </span>
                </td>
                <td>{p.date}</td>
                <td>
                  <div className="table-actions">
                    {p.status === "pending" && (
                      <button
                        className="btn btn-sm btn-success"
                        onClick={() => handleApprove(p.id)}
                      >
                        Approve
                      </button>
                    )}
                    {p.status === "completed" && (
                      <button
                        className="btn btn-sm btn-secondary"
                        onClick={() => handleRefund(p.id)}
                      >
                        Refund
                      </button>
                    )}
                    <button className="icon-btn view" title="View Details">
                      👁
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="pagination">
          <span>
            Showing {filtered.length} of {payments.length} transactions
          </span>
          <div className="pagination-pages">
            <button className="page-btn active">1</button>
            <button className="page-btn">2</button>
            <button className="page-btn">3</button>
          </div>
        </div>
      </div>
    </>
  );
};

export { Payments };
