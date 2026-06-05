import { zodResolver } from "@hookform/resolvers/zod";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import z from "zod";
import "./NotificationsAdmin.css"

const NotificationSchema = z.object({
  title: z.string().min(3, "Notification title must be at least 3 characters"),
  message: z.string().min(10, "Message must be at least 10 characters"),
  target: z.enum(["all", "maids", "employers", "candidates"]),
  type: z.enum(["user", "payment", "job", "training"]),
});

const NotificationsAdmin = () => {
  // const initialNotifs = [
  //   {
  //     id: 1,
  //     title: "New User Registration",
  //     message: "Ahmed Ali just registered on the platform",
  //     type: "user",
  //     read: false,
  //     time: "2 min ago",
  //   },
  //   {
  //     id: 2,
  //     title: "Payment Received",
  //     message: "Payment of PKR 5,500 received for Job #1042",
  //     type: "payment",
  //     read: false,
  //     time: "8 min ago",
  //   },
  //   {
  //     id: 3,
  //     title: "Job Application",
  //     message: "New application for 'House Cook' in Lahore",
  //     type: "job",
  //     read: false,
  //     time: "15 min ago",
  //   },
  //   {
  //     id: 4,
  //     title: "Maid Verification Pending",
  //     message: "Fatima Bibi submitted documents for verification",
  //     type: "user",
  //     read: false,
  //     time: "30 min ago",
  //   },
  //   {
  //     id: 5,
  //     title: "New Marketplace Listing",
  //     message: "Pak Supplies added 'Cleaning Kit' to marketplace",
  //     type: "user",
  //     read: true,
  //     time: "1h ago",
  //   },
  //   {
  //     id: 6,
  //     title: "Training Completed",
  //     message: "24 users completed 'Professional Cleaning Techniques'",
  //     type: "training",
  //     read: true,
  //     time: "3h ago",
  //   },
  //   {
  //     id: 7,
  //     title: "Commission Disbursed",
  //     message: "PKR 12,000 commission disbursed to 5 agents",
  //     type: "payment",
  //     read: true,
  //     time: "5h ago",
  //   },
  //   {
  //     id: 8,
  //     title: "Low Stock Alert",
  //     message: "Vacuum Cleaner stock is below 10 units",
  //     type: "user",
  //     read: true,
  //     time: "8h ago",
  //   },
  // ];

  const typeColors = {
    user: "#4f6ef7",
    payment: "#22c55e",
    job: "#f59e0b",
    training: "#22c55e",
  };
  const typeIcons = { user: "👤", payment: "💳", job: "💼", training: "🎓" };
  const defaults = { title: "", message: "", target: "all", type: "user" };
  const [notifs, setNotifs] = useState([]);
  const [typeFilter, setTypeFilter] = useState("All");
  const [readFilter, setReadFilter] = useState("All");
  const [showComposeModal, setShowComposeModal] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(NotificationSchema),
    defaultValues: defaults,
  });

  const filtered = notifs.filter((n) => {
    const mt = typeFilter === "All" || n.type === typeFilter;
    const mr =
      readFilter === "All" || (readFilter === "Unread" ? !n.read : n.read);
    return mt && mr;
  });

  const markRead = (id) => {
    // TODO: Backend — PATCH /api/admin/notifications/:id/read
    setNotifs(notifs.map((n) => (n.id === id ? { ...n, read: true } : n)));
  };

  const markAllRead = () => {
    // TODO: Backend — POST /api/admin/notifications/mark-all-read
    setNotifs(notifs.map((n) => ({ ...n, read: true })));
  };

  const handleDelete = (id) => {
    // TODO: Backend — DELETE /api/admin/notifications/:id
    setNotifs(notifs.filter((n) => n.id !== id));
  };

  const openCompose = () => {
    reset(defaults);
    setShowComposeModal(true);
  };

  const onSend = (data) => {
    // TODO: Backend — POST /api/admin/notifications/send (or /broadcast for all)
    alert(
      `Notification "${data.title}" sent to ${data.target === "all" ? "all users" : data.target}!`,
    );
    setShowComposeModal(false);
  };

  const unreadCount = notifs.filter((n) => !n.read).length;
  return (
    <>
      <div className="page-header">
        <div>
          <div className="page-title">Notifications</div>
          <div className="page-subtitle">
            Manage and send platform notifications
          </div>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          {unreadCount > 0 && (
            <button className="btn btn-secondary" onClick={markAllRead}>
              Mark All Read ({unreadCount})
            </button>
          )}
          <button className="btn btn-primary" onClick={openCompose}>
            + Send Notification
          </button>
        </div>
      </div>

      <div
        className="stats-grid"
        style={{ gridTemplateColumns: "repeat(4, 1fr)" }}
      >
        {[
          {
            label: "Total",
            value: notifs.length,
            icon: "🔔",
            color: "#4f6ef7",
            bg: "#e8ecff",
          },
          {
            label: "Unread",
            value: unreadCount,
            icon: "🔴",
            color: "#ef4444",
            bg: "#fee2e2",
          },
          {
            label: "Today",
            value: notifs.filter(
              (n) => n.time.includes("min") || n.time === "1h ago",
            ).length,
            icon: "📅",
            color: "#f59e0b",
            bg: "#fef3c7",
          },
          {
            label: "Sent to Users",
            value: "0",
            icon: "📤",
            color: "#22c55e",
            bg: "#dcfce7",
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
          <select
            className="select-filter"
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
          >
            <option>All</option>
            {["user", "payment", "job", "training"].map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
          <select
            className="select-filter"
            value={readFilter}
            onChange={(e) => setReadFilter(e.target.value)}
          >
            <option>All</option>
            <option>Unread</option>
            <option>Read</option>
          </select>
          <span
            style={{
              marginLeft: "auto",
              fontSize: 12,
              color: "var(--text-muted)",
            }}
          >
            {filtered.length} notifications
          </span>
        </div>

        <div className="notif-feed">
          {filtered.map((n) => (
            <div key={n.id} className={`notif-row ${!n.read ? "unread" : ""}`}>
              <div
                className="notif-row-icon"
                style={{
                  background: typeColors[n.type] + "20",
                  color: typeColors[n.type],
                }}
              >
                {typeIcons[n.type]}
              </div>
              <div className="notif-row-content">
                <div className="notif-row-title">
                  {n.title} {!n.read && <span className="notif-dot" />}
                </div>
                <div className="notif-row-message">{n.message}</div>
                <div className="notif-row-time">{n.time}</div>
              </div>
              <div className="notif-row-actions">
                <span
                  className={`badge badge-${n.type === "payment" ? "success" : n.type === "job" ? "warning" : "primary"}`}
                >
                  {n.type}
                </span>
                {!n.read && (
                  <button
                    className="btn btn-sm btn-secondary"
                    onClick={() => markRead(n.id)}
                  >
                    Mark Read
                  </button>
                )}
                <button
                  className="icon-btn delete"
                  onClick={() => handleDelete(n.id)}
                >
                  🗑
                </button>
              </div>
            </div>
          ))}
          {filtered.length === 0 && (
            <div className="empty-state">
              <div className="empty-state-icon">🔕</div>
              <h3>No Notifications</h3>
              <p>All caught up!</p>
            </div>
          )}
        </div>
        <div className="pagination">
          <span>Showing {filtered.length} notifications</span>
          <div className="pagination-pages">
            <button className="page-btn active">1</button>
            <button className="page-btn">2</button>
          </div>
        </div>
      </div>

      {showComposeModal && (
        <div
          className="modal-backdrop"
          onClick={() => setShowComposeModal(false)}
        >
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <span className="modal-title">Send Notification</span>
              <button
                type="button"
                className="modal-close"
                onClick={() => setShowComposeModal(false)}
              >
                ×
              </button>
            </div>
            <form onSubmit={handleSubmit(onSend)}>
              <div className="modal-body">
                <div className="form-group">
                  <label className="form-label">
                    Title *{" "}
                    <span
                      style={{ fontWeight: 400, color: "var(--text-muted)" }}
                    >
                      (min 3 characters)
                    </span>
                  </label>
                  <input
                    className={`form-control${errors.title ? " input-error" : ""}`}
                    placeholder="Notification title"
                    {...register("title")}
                  />
                  {errors.title && (
                    <span className="field-error">{errors.title.message}</span>
                  )}
                </div>
                <div className="form-group">
                  <label className="form-label">
                    Message *{" "}
                    <span
                      style={{ fontWeight: 400, color: "var(--text-muted)" }}
                    >
                      (min 10 characters)
                    </span>
                  </label>
                  <textarea
                    className={`form-control${errors.message ? " input-error" : ""}`}
                    rows={4}
                    placeholder="Notification message..."
                    style={{ resize: "vertical" }}
                    {...register("message")}
                  />
                  {errors.message && (
                    <span className="field-error">
                      {errors.message.message}
                    </span>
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
                    <label className="form-label">Target Audience</label>
                    <select className="form-control" {...register("target")}>
                      <option value="all">All Users</option>
                      <option value="maids">All Maids</option>
                      <option value="employers">All Employers</option>
                      <option value="candidates">All Candidates</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Type</label>
                    <select className="form-control" {...register("type")}>
                      <option value="user">User</option>
                      <option value="payment">Payment</option>
                      <option value="job">Job</option>
                      <option value="training">Training</option>
                    </select>
                  </div>
                </div>
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setShowComposeModal(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  Send Now
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export { NotificationsAdmin };
