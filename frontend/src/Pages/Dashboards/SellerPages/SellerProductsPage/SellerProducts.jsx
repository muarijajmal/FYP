import React from "react";
import { Package, Plus, Search, Edit, Trash2, Eye, X } from "lucide-react";
import { useState } from "react";
import "./SellerProducts.css";

const SellerProducts = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All Categories");
  const [selectedStatus, setSelectedStatus] = useState("All Status");
  const [showModal, setShowModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  const [products, setProducts] = useState([
    {
      id: 1,
      name: "Handmade Ceramic Vase",
      category: "Home Decor",
      price: "$45.00",
      stock: 12,
      status: "Active",
      sales: 45,
    },
    {
      id: 2,
      name: "Organic Honey Jar Set",
      category: "Food",
      price: "$28.00",
      stock: 25,
      status: "Active",
      sales: 67,
    },
    {
      id: 3,
      name: "Watercolor Art Print",
      category: "Art",
      price: "$35.00",
      stock: 8,
      status: "Active",
      sales: 23,
    },
    {
      id: 4,
      name: "Natural Soap Collection",
      category: "Beauty",
      price: "$22.00",
      stock: 0,
      status: "Out of Stock",
      sales: 89,
    },
  ]);

  const [formData, setFormData] = useState({
    name: "",
    category: "",
    price: "",
    stock: "",
    status: "Active",
  });

  const categories = [
    "Home Decor",
    "Food",
    "Art",
    "Beauty",
    "Electronics",
    "Clothing",
    "Books",
  ];
  const statuses = ["Active", "Out of Stock", "Draft"];

  // Handle form input change
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // Add new product
  const handleAddProduct = () => {
    if (
      !formData.name ||
      !formData.category ||
      !formData.price ||
      !formData.stock
    ) {
      alert("Please fill all fields");
      return;
    }

    const newProduct = {
      id: products.length + 1,
      name: formData.name,
      category: formData.category,
      price: `$${formData.price}`,
      stock: parseInt(formData.stock),
      status: formData.status,
      sales: 0,
    };

    setProducts([...products, newProduct]);
    setShowModal(false);
    resetForm();
    alert("Product added successfully!");
  };

  // Edit product
  const handleEditProduct = (product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      category: product.category,
      price: product.price.replace("$", ""),
      stock: product.stock.toString(),
      status: product.status,
    });
    setShowModal(true);
  };

  // Update product
  const handleUpdateProduct = () => {
    if (
      !formData.name ||
      !formData.category ||
      !formData.price ||
      !formData.stock
    ) {
      alert("Please fill all fields");
      return;
    }

    const updatedProducts = products.map((product) =>
      product.id === editingProduct.id
        ? {
            ...product,
            name: formData.name,
            category: formData.category,
            price: `$${formData.price}`,
            stock: parseInt(formData.stock),
            status: formData.status,
          }
        : product,
    );

    setProducts(updatedProducts);
    setShowModal(false);
    setEditingProduct(null);
    resetForm();
    alert("Product updated successfully!");
  };

  // Delete product
  const handleDeleteProduct = (id, name) => {
    if (window.confirm(`Are you sure you want to delete "${name}"?`)) {
      setProducts(products.filter((product) => product.id !== id));
      alert("Product deleted successfully!");
    }
  };

  // View product details
  const handleViewProduct = (product) => {
    alert(
      `Product Details:\nName: ${product.name}\nCategory: ${product.category}\nPrice: ${product.price}\nStock: ${product.stock}\nSales: ${product.sales}\nStatus: ${product.status}`,
    );
  };

  // Reset form
  const resetForm = () => {
    setFormData({
      name: "",
      category: "",
      price: "",
      stock: "",
      status: "Active",
    });
  };

  // Close modal
  const closeModal = () => {
    setShowModal(false);
    setEditingProduct(null);
    resetForm();
  };

  // Filter products based on search and filters
  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    const matchesCategory =
      selectedCategory === "All Categories" ||
      product.category === selectedCategory;
    const matchesStatus =
      selectedStatus === "All Status" || product.status === selectedStatus;
    return matchesSearch && matchesCategory && matchesStatus;
  });
  return (
    <>
      <div className="seller_products">
        <main className="seller_products_main">
          {/* Header */}
          <header className="seller_products_header">
            <div>
              <h1 className="seller_products_title">Product Management</h1>
              <p className="seller_products_subtitle">
                Manage your product listings
              </p>
            </div>
            <button
              onClick={() => setShowModal(true)}
              className="seller_add_btn"
            >
              <Plus size={20} />
              Add Product
            </button>
          </header>

          {/* Search and Filter */}
          <div className="seller_filter_section">
            <div className="seller_filter_wrapper">
              <div className="seller_search_wrapper">
                <Search size={18} className="seller_search_icon" />
                <input
                  type="text"
                  placeholder="Search products..."
                  className="seller_search_input"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <select
                className="seller_filter_select"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
              >
                <option>All Categories</option>
                {categories.map((cat) => (
                  <option key={cat}>{cat}</option>
                ))}
              </select>
              <select
                className="seller_filter_select"
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
              >
                <option>All Status</option>
                {statuses.map((status) => (
                  <option key={status}>{status}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Products Table */}
          <div className="seller_products_table_wrapper">
            <div className="seller_table_card">
              <div className="seller_table_header">
                <h2 className="seller_table_title">Product List</h2>
                <span className="seller_product_count">
                  {filteredProducts.length} products
                </span>
              </div>
              <div className="seller_table_scroll">
                <table className="seller_table">
                  <thead>
                    <tr>
                      <th>Product</th>
                      <th>Category</th>
                      <th>Price</th>
                      <th>Stock</th>
                      <th>Sales</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredProducts.length === 0 ? (
                      <tr>
                        <td colSpan="7" className="seller_empty_cell">
                          <div className="seller_empty_state">
                            <Package size={48} className="seller_empty_icon" />
                            <h3>No Products Found</h3>
                            <p>Try adjusting your search or filter criteria</p>
                          </div>
                        </td>
                      </tr>
                    ) : (
                      filteredProducts.map((product) => (
                        <tr key={product.id}>
                          <td>
                            <div className="seller_product_cell">
                              <div className="seller_product_placeholder"></div>
                              <span className="seller_product_name">
                                {product.name}
                              </span>
                            </div>
                          </td>
                          <td>{product.category}</td>
                          <td className="seller_product_price">
                            {product.price}
                          </td>
                          <td>
                            <span
                              className={
                                product.stock === 0 ? "seller_stock_zero" : ""
                              }
                            >
                              {product.stock}
                            </span>
                          </td>
                          <td>{product.sales}</td>
                          <td>
                            <span
                              className={`seller_status_badge seller_status_${product.status === "Active" ? "active" : "outofstock"}`}
                            >
                              {product.status}
                            </span>
                          </td>
                          <td>
                            <div className="seller_action_buttons">
                              <button
                                onClick={() => handleViewProduct(product)}
                                className="seller_action_btn"
                                title="View"
                              >
                                <Eye size={16} />
                              </button>
                              <button
                                onClick={() => handleEditProduct(product)}
                                className="seller_action_btn"
                                title="Edit"
                              >
                                <Edit size={16} />
                              </button>
                              <button
                                onClick={() =>
                                  handleDeleteProduct(product.id, product.name)
                                }
                                className="seller_action_btn seller_action_btn_danger"
                                title="Delete"
                              >
                                <Trash2 size={16} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </main>

        {/* Add/Edit Product Modal */}
        {showModal && (
          <div className="seller_modal_overlay" onClick={closeModal}>
            <div className="seller_modal" onClick={(e) => e.stopPropagation()}>
              <div className="seller_modal_header">
                <h2>{editingProduct ? "Edit Product" : "Add New Product"}</h2>
                <button onClick={closeModal} className="seller_modal_close">
                  <X size={20} />
                </button>
              </div>
              <div className="seller_modal_body">
                <div className="seller_form_group">
                  <label>Product Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Enter product name"
                    className="seller_form_input"
                  />
                </div>
                <div className="seller_form_group">
                  <label>Category *</label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleInputChange}
                    className="seller_form_select"
                  >
                    <option value="">Select Category</option>
                    {categories.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="seller_form_row">
                  <div className="seller_form_group">
                    <label>Price ($) *</label>
                    <input
                      type="number"
                      name="price"
                      value={formData.price}
                      onChange={handleInputChange}
                      placeholder="0.00"
                      className="seller_form_input"
                      step="0.01"
                    />
                  </div>
                  <div className="seller_form_group">
                    <label>Stock *</label>
                    <input
                      type="number"
                      name="stock"
                      value={formData.stock}
                      onChange={handleInputChange}
                      placeholder="Quantity"
                      className="seller_form_input"
                    />
                  </div>
                </div>
                <div className="seller_form_group">
                  <label>Status</label>
                  <select
                    name="status"
                    value={formData.status}
                    onChange={handleInputChange}
                    className="seller_form_select"
                  >
                    {statuses.map((status) => (
                      <option key={status} value={status}>
                        {status}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="seller_modal_footer">
                <button onClick={closeModal} className="seller_btn_cancel">
                  Cancel
                </button>
                <button
                  onClick={
                    editingProduct ? handleUpdateProduct : handleAddProduct
                  }
                  className="seller_btn_save"
                >
                  {editingProduct ? "Update Product" : "Add Product"}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export { SellerProducts };
