import { zodResolver } from "@hookform/resolvers/zod";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import z from "zod";

const MarketplaceSchema = z.object({
  name: z.string().min(3, "Product name must be at least 3 characters"),
  seller: z.string().min(2, "Seller name is required"),
  price: z.string().min(1, "Price is required"),
  category: z.string().min(1, "Category is required"),
  stock: z.union([
    z
      .string()
      .regex(/^\d+$/, "Stock must be a whole number")
      .refine((v) => +v >= 0, "Stock cannot be negative"),
    z.number().min(0, "Stock cannot be negative"),
  ]),
  status: z.enum(["pending", "active", "inactive"]),
});

const MarketplaceManagement = () => {
  const initialItems = [
    {
      id: 1,
      name: "Professional Cleaning Kit",
      seller: "Pak Supplies",
      price: "PKR 2,500",
      category: "Cleaning",
      stock: 45,
      status: "active",
      orders: 0,
    },
    // {
    //   id: 2,
    //   name: "Chef Uniform Set",
    //   seller: "Uniform Hub",
    //   price: "PKR 3,200",
    //   category: "Clothing",
    //   stock: 30,
    //   status: "active",
    //   orders: 15,
    // },
    // {
    //   id: 3,
    //   name: "Maid Apron Pack (5)",
    //   seller: "Home Essentials",
    //   price: "PKR 1,800",
    //   category: "Clothing",
    //   stock: 100,
    //   status: "active",
    //   orders: 67,
    // },
    // {
    //   id: 4,
    //   name: "Vacuum Cleaner",
    //   seller: "Tech Mart",
    //   price: "PKR 18,000",
    //   category: "Equipment",
    //   stock: 8,
    //   status: "pending",
    //   orders: 0,
    // },
    // {
    //   id: 5,
    //   name: "Cooking Utensil Set",
    //   seller: "Kitchen World",
    //   price: "PKR 4,500",
    //   category: "Kitchen",
    //   stock: 25,
    //   status: "active",
    //   orders: 31,
    // },
    // {
    //   id: 6,
    //   name: "Baby Monitor",
    //   seller: "Baby Zone",
    //   price: "PKR 12,000",
    //   category: "Childcare",
    //   stock: 12,
    //   status: "inactive",
    //   orders: 5,
    // },
    // {
    //   id: 7,
    //   name: "Garden Tool Kit",
    //   seller: "Green Thumb",
    //   price: "PKR 3,800",
    //   category: "Gardening",
    //   stock: 20,
    //   status: "active",
    //   orders: 18,
    // },
    // {
    //   id: 8,
    //   name: "Security Uniform",
    //   seller: "Guard Gear",
    //   price: "PKR 5,500",
    //   category: "Clothing",
    //   stock: 50,
    //   status: "pending",
    //   orders: 0,
    // },
  ];

  const categories = [
    "All",
    "Cleaning",
    "Clothing",
    "Equipment",
    "Kitchen",
    "Childcare",
    "Gardening",
  ];
  const statusColors = {
    active: "success",
    pending: "warning",
    inactive: "danger",
  };
  const defaults = {
    name: "",
    seller: "",
    price: "",
    category: "Cleaning",
    stock: "",
    status: "pending",
  };
  const [items, setItems] = useState(initialItems);
  const [search, setSearch] = useState("");
  const [catFilter, setCatFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [editItem, setEditItem] = useState(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(MarketplaceSchema),
    defaultValues: defaults,
  });

  const filtered = items.filter((it) => {
    const ms =
      it.name.toLowerCase().includes(search.toLowerCase()) ||
      it.seller.toLowerCase().includes(search.toLowerCase());
    const mc = catFilter === "All" || it.category === catFilter;
    const mst = statusFilter === "All" || it.status === statusFilter;
    return ms && mc && mst;
  });

  const openAdd = () => {
    setEditItem(null);
    reset(defaults);
    setShowModal(true);
  };
  const openEdit = (it) => {
    setEditItem(it);
    reset({
      name: it.name,
      seller: it.seller,
      price: it.price,
      category: it.category,
      stock: String(it.stock),
      status: it.status,
    });
    setShowModal(true);
  };

  const onSave = (data) => {
    if (editItem) {
      // TODO: Backend — PUT /api/admin/marketplace/:editItem.id
      setItems(
        items.map((it) =>
          it.id === editItem.id
            ? { ...it, ...data, stock: Number(data.stock) }
            : it,
        ),
      );
    } else {
      // TODO: Backend — POST /api/admin/marketplace
      setItems([
        ...items,
        { id: Date.now(), ...data, stock: Number(data.stock), orders: 0 },
      ]);
    }
    setShowModal(false);
  };

  const handleApprove = (id) => {
    // TODO: Backend — PATCH /api/admin/marketplace/:id/approve
    setItems(
      items.map((it) => (it.id === id ? { ...it, status: "active" } : it)),
    );
  };

  const handleDelete = (id) => {
    // TODO: Backend — DELETE /api/admin/marketplace/:id
    if (confirm("Remove this listing?"))
      setItems(items.filter((it) => it.id !== id));
  };
  return (
    <>
      <div className="page-header">
        <div>
          <div className="page-title">Marketplace Management</div>
          <div className="page-subtitle">
            Manage product listings, approvals and inventory
          </div>
        </div>
        <button className="btn btn-primary" onClick={openAdd}>
          + Add Listing
        </button>
      </div>

      <div
        className="stats-grid"
        style={{ gridTemplateColumns: "repeat(4, 1fr)" }}
      >
        {[
          {
            label: "Total Listings",
            value: items.length,
            icon: "🛒",
            color: "#4f6ef7",
            bg: "#e8ecff",
          },
          {
            label: "Active",
            value: items.filter((i) => i.status === "active").length,
            icon: "✅",
            color: "#22c55e",
            bg: "#dcfce7",
          },
          {
            label: "Pending Review",
            value: items.filter((i) => i.status === "pending").length,
            icon: "⏳",
            color: "#f59e0b",
            bg: "#fef3c7",
          },
          {
            label: "Total Orders",
            value: items.reduce((a, i) => a + i.orders, 0),
            icon: "📦",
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
            placeholder="Search products..."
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
            <option>inactive</option>
          </select>
        </div>
        <table className="data-table">
          <thead>
            <tr>
              <th>Product Name</th>
              <th>Seller</th>
              <th>Category</th>
              <th>Price</th>
              <th>Stock</th>
              <th>Orders</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((it) => (
              <tr key={it.id}>
                <td>
                  <span style={{ fontWeight: 600 }}>{it.name}</span>
                </td>
                <td>{it.seller}</td>
                <td>
                  <span className="badge badge-primary">{it.category}</span>
                </td>
                <td style={{ fontWeight: 600 }}>{it.price}</td>
                <td>
                  <span
                    style={{
                      color: it.stock < 10 ? "var(--danger)" : "inherit",
                    }}
                  >
                    {it.stock}
                  </span>
                </td>
                <td>{it.orders}</td>
                <td>
                  <span className={`badge badge-${statusColors[it.status]}`}>
                    {it.status}
                  </span>
                </td>
                <td>
                  <div className="table-actions">
                    {it.status === "pending" && (
                      <button
                        className="btn btn-sm btn-success"
                        onClick={() => handleApprove(it.id)}
                      >
                        Approve
                      </button>
                    )}
                    <button
                      className="icon-btn edit"
                      onClick={() => openEdit(it)}
                    >
                      ✏️
                    </button>
                    <button
                      className="icon-btn delete"
                      onClick={() => handleDelete(it.id)}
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
            Showing {filtered.length} of {items.length} listings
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
                {editItem ? "Edit Listing" : "Add New Listing"}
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
                  <label className="form-label">Product Name *</label>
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
                    <label className="form-label">Seller *</label>
                    <input
                      className={`form-control${errors.seller ? " input-error" : ""}`}
                      {...register("seller")}
                    />
                    {errors.seller && (
                      <span className="field-error">
                        {errors.seller.message}
                      </span>
                    )}
                  </div>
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
                </div>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: 12,
                  }}
                >
                  <div className="form-group">
                    <label className="form-label">Price *</label>
                    <input
                      className={`form-control${errors.price ? " input-error" : ""}`}
                      placeholder="PKR 2,500"
                      {...register("price")}
                    />
                    {errors.price && (
                      <span className="field-error">
                        {errors.price.message}
                      </span>
                    )}
                  </div>
                  <div className="form-group">
                    <label className="form-label">Stock *</label>
                    <input
                      className={`form-control${errors.stock ? " input-error" : ""}`}
                      type="number"
                      {...register("stock")}
                    />
                    {errors.stock && (
                      <span className="field-error">
                        {errors.stock.message}
                      </span>
                    )}
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Status</label>
                  <select className="form-control" {...register("status")}>
                    <option>pending</option>
                    <option>active</option>
                    <option>inactive</option>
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
                  {editItem ? "Update" : "Add Listing"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export { MarketplaceManagement };
