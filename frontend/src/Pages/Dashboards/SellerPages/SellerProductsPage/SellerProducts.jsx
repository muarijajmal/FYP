import React from "react";
import { Package, Plus, Search, Edit, Trash2, Eye, X } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import "./SellerProducts.css";

// Zod Schema for Product Validation
const productSchema = z.object({
  name: z
    .string()
    .min(1, "Product name is required")
    .min(2, "Product name must be at least 2 characters")
    .max(100, "Product name must be less than 100 characters"),
  category: z.string().min(1, "Category is required"),
  price: z
    .string()
    .min(1, "Price is required")
    .regex(/^\d+(\.\d{1,2})?$/, "Price must be a valid number (e.g., 10.99)"),
  stock: z
    .string()
    .min(1, "Stock is required")
    .regex(/^\d+$/, "Stock must be a positive integer"),
  status: z.enum(["Active", "Out of Stock", "Draft"], {
    errorMap: () => ({ message: "Please select a valid status" }),
  }),
});

const SellerProducts = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All Categories");
  const [selectedStatus, setSelectedStatus] = useState("All Status");
  const [showModal, setShowModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  const [products, setProducts] = useState([
    // {
    //   id: 1,
    //   name: "Handmade Ceramic Vase",
    //   category: "Home Decor",
    //   price: "$45.00",
    //   stock: 12,
    //   status: "Active",
    //   sales: 45,
    // },
    // {
    //   id: 2,
    //   name: "Organic Honey Jar Set",
    //   category: "Food",
    //   price: "$28.00",
    //   stock: 25,
    //   status: "Active",
    //   sales: 67,
    // },
    // {
    //   id: 3,
    //   name: "Watercolor Art Print",
    //   category: "Art",
    //   price: "$35.00",
    //   stock: 8,
    //   status: "Active",
    //   sales: 23,
    // },
    // {
    //   id: 4,
    //   name: "Natural Soap Collection",
    //   category: "Beauty",
    //   price: "$22.00",
    //   stock: 0,
    //   status: "Out of Stock",
    //   sales: 89,
    // },
  ]);

  // Initialize react-hook-form with Zod resolver
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(productSchema),
    defaultValues: {
      name: "",
      category: "",
      price: "",
      stock: "",
      status: "Active",
    },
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

  // Add new product
  const handleAddProduct = (data) => {
    const newProduct = {
      id: products.length + 1,
      name: data.name,
      category: data.category,
      price: `$${parseFloat(data.price).toFixed(2)}`,
      stock: parseInt(data.stock),
      status: data.status,
      sales: 0,
    };

    setProducts([...products, newProduct]);
    setShowModal(false);
    resetForm();
  };

  // Edit product
  const handleEditProduct = (product) => {
    setEditingProduct(product);
    // Set form values for editing
    setValue("name", product.name);
    setValue("category", product.category);
    setValue("price", product.price.replace("$", ""));
    setValue("stock", product.stock.toString());
    setValue("status", product.status);
    setShowModal(true);
  };

  // Update product
  const handleUpdateProduct = (data) => {
    if (!editingProduct) return;

    const updatedProducts = products.map((product) =>
      product.id === editingProduct.id
        ? {
            ...product,
            name: data.name,
            category: data.category,
            price: `$${parseFloat(data.price).toFixed(2)}`,
            stock: parseInt(data.stock),
            status: data.status,
          }
        : product,
    );

    setProducts(updatedProducts);
    setShowModal(false);
    setEditingProduct(null);
    resetForm();
  };

  // Delete product
  const handleDeleteProduct = (id, name) => {
    if (window.confirm(`Are you sure you want to delete "${name}"?`)) {
      setProducts(products.filter((product) => product.id !== id));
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
    reset({
      name: "",
      category: "",
      price: "",
      stock: "",
      status: "Active",
    });
    setEditingProduct(null);
  };

  // Close modal
  const closeModal = () => {
    setShowModal(false);
    resetForm();
  };

  // Form submission handler
  const onSubmit = (data) => {
    if (editingProduct) {
      handleUpdateProduct(data);
    } else {
      handleAddProduct(data);
    }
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
          <button onClick={() => setShowModal(true)} className="seller_add_btn">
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
                      <td colSpan={7} className="seller_empty_cell">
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

      {/* Add/Edit Product Modal with Form Validation */}
      {showModal && (
        <div className="seller_modal_overlay" onClick={closeModal}>
          <div className="seller_modal" onClick={(e) => e.stopPropagation()}>
            <div className="seller_modal_header">
              <h2>{editingProduct ? "Edit Product" : "Add New Product"}</h2>
              <button onClick={closeModal} className="seller_modal_close">
                <X size={20} />
              </button>
            </div>
            <form onSubmit={handleSubmit(onSubmit)}>
              <div className="seller_modal_body">
                <div className="seller_form_group">
                  <label>Product Name *</label>
                  <input
                    type="text"
                    {...register("name")}
                    placeholder="Enter product name"
                    className={`seller_form_input ${errors.name ? "seller_input_error" : ""}`}
                  />
                  {errors.name && (
                    <span className="seller_error_message">
                      {errors.name.message}
                    </span>
                  )}
                </div>

                <div className="seller_form_group">
                  <label>Category *</label>
                  <select
                    {...register("category")}
                    className={`seller_form_select ${errors.category ? "seller_input_error" : ""}`}
                  >
                    <option value="">Select Category</option>
                    {categories.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                  {errors.category && (
                    <span className="seller_error_message">
                      {errors.category.message}
                    </span>
                  )}
                </div>

                <div className="seller_form_row">
                  <div className="seller_form_group">
                    <label>Price ($) *</label>
                    <input
                      type="number"
                      step="0.01"
                      {...register("price")}
                      placeholder="0.00"
                      className={`seller_form_input ${errors.price ? "seller_input_error" : ""}`}
                    />
                    {errors.price && (
                      <span className="seller_error_message">
                        {errors.price.message}
                      </span>
                    )}
                  </div>

                  <div className="seller_form_group">
                    <label>Stock *</label>
                    <input
                      type="number"
                      {...register("stock")}
                      placeholder="Quantity"
                      className={`seller_form_input ${errors.stock ? "seller_input_error" : ""}`}
                    />
                    {errors.stock && (
                      <span className="seller_error_message">
                        {errors.stock.message}
                      </span>
                    )}
                  </div>
                </div>

                <div className="seller_form_group">
                  <label>Status</label>
                  <select
                    {...register("status")}
                    className={`seller_form_select ${errors.status ? "seller_input_error" : ""}`}
                  >
                    {statuses.map((status) => (
                      <option key={status} value={status}>
                        {status}
                      </option>
                    ))}
                  </select>
                  {errors.status && (
                    <span className="seller_error_message">
                      {errors.status.message}
                    </span>
                  )}
                </div>
              </div>

              <div className="seller_modal_footer">
                <button
                  type="button"
                  onClick={closeModal}
                  className="seller_btn_cancel"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="seller_btn_save"
                  disabled={isSubmitting}
                >
                  {isSubmitting
                    ? editingProduct
                      ? "Updating..."
                      : "Adding..."
                    : editingProduct
                      ? "Update Product"
                      : "Add Product"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export { SellerProducts };
