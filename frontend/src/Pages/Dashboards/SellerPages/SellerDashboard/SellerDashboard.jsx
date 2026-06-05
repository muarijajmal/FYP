import React from "react";
import {
  DollarSign,
  Package,
  ShoppingCart,
  TrendingUp,
  Eye,
  Edit,
  Trash2,
  ChevronRight,
  AlertCircle,
} from "lucide-react";
import "./SellerDashboard.css";
import { useNavigate } from "react-router-dom";

const SellerDashboard = () => {
  const navigate = useNavigate();
  const stats = [
    {
      label: "Total Sales",
      value: "0",
      change: "+12.5%",
      icon: DollarSign,
      color: "green",
    },
    {
      label: "Total Orders",
      value: "1",
      change: "+8.2%",
      icon: ShoppingCart,
      color: "blue",
    },
    {
      label: "Revenue",
      value: "PKR 0",
      change: "+15.3%",
      icon: TrendingUp,
      color: "purple",
    },
    {
      label: "Active Products",
      value: "0",
      change: "+3",
      icon: Package,
      color: "orange",
    },
  ];

  const products = [
    {
      id: 1,
      name: "Handmade Ceramic Vase",
      price: "PKR45.00",
      stock: 12,
      status: "Active",
    },
    // {
    //   id: 2,
    //   name: "Organic Honey Jar Set",
    //   price: "$28.00",
    //   stock: 25,
    //   status: "Active",
    // },
    // {
    //   id: 3,
    //   name: "Watercolor Art Print",
    //   price: "PKR35.00",
    //   stock: 0,
    //   status: "Out of Stock",
    // },
  ];

  const recentOrders = [
    {
      id: "#ORD-1234",
      customer: "Sarah Johnson",
      product: "Ceramic Vase",
      amount: "PKR45.00",
      status: "Delivered",
    },
    {
      id: "#ORD-1235",
      customer: "Mike Chen",
      product: "Honey Set",
      amount: "PKR28.00",
      status: "Processing",
    },
    {
      id: "#ORD-1236",
      customer: "Emma Wilson",
      product: "Art Print",
      amount: "PKR35.00",
      status: "Shipped",
    },
  ];

  // Placeholder functionality
  const handleViewAllProducts = () => navigate("/sellerProducts");

  const handleViewAllOrders = () => navigate("/sellerOrders");
  const handleViewProduct = (product) => alert(`View product: ${product.name}`);
  const handleEditProduct = (product) => alert(`Edit product: ${product.name}`);
  const handleDeleteProduct = (product) =>
    alert(`Delete product: ${product.name}`);
  const handleAddProduct = () => alert("Add new product - Open product form");
  return (
    <>
      <div className="seller_dashboard">
        <main className="seller_main">
          {/* Header */}
          <header className="seller_header">
            <h1 className="seller_title">Seller Dashboard</h1>
            <p className="seller_subtitle">
              Welcome back! Here's what's happening with your store.
            </p>
          </header>

          {/* Stats Grid */}
          <section className="seller_stats">
            <div className="seller_stats_grid">
              {stats.map((stat) => (
                <div key={stat.label} className="seller_stat_card">
                  <div className="seller_stat_header">
                    <div
                      className={`seller_stat_icon seller_stat_icon_${stat.color}`}
                    >
                      <stat.icon className="seller_stat_icon_svg" />
                    </div>
                    <span className="seller_stat_change">{stat.change}</span>
                  </div>
                  <h3 className="seller_stat_value">{stat.value}</h3>
                  <p className="seller_stat_label">{stat.label}</p>
                </div>
              ))}
            </div>
          </section>

          <div className="seller_two_columns">
            {/* Products Table */}
            <section className="seller_products_section">
              <div className="seller_card">
                <div className="seller_card_header">
                  <h2 className="seller_card_title">Recent Products</h2>
                  <button
                    onClick={handleViewAllProducts}
                    className="seller_view_all_btn"
                  >
                    View All
                    <ChevronRight size={16} />
                  </button>
                </div>
                <div className="seller_table_wrapper">
                  {products.length === 0 ? (
                    <div className="seller_empty_state">
                      <div className="seller_empty_icon">
                        <Package size={48} />
                      </div>
                      <h3 className="seller_empty_title">No Products Yet</h3>
                      <p className="seller_empty_text">
                        Start adding products to your store.
                      </p>
                      <button
                        onClick={handleAddProduct}
                        className="seller_empty_btn"
                      >
                        Add Product
                      </button>
                    </div>
                  ) : (
                    <table className="seller_table">
                      <thead>
                        <tr>
                          <th>Product</th>
                          <th>Price</th>
                          <th>Stock</th>
                          <th>Status</th>
                          <th>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {products.map((product) => (
                          <tr key={product.id}>
                            <td>
                              <div className="seller_product_cell">
                                <div className="seller_product_placeholder"></div>
                                <span className="seller_product_name">
                                  {product.name}
                                </span>
                              </div>
                            </td>
                            <td className="seller_product_price">
                              {product.price}
                            </td>
                            <td className="seller_product_stock">
                              {product.stock}
                            </td>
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
                                  onClick={() => handleDeleteProduct(product)}
                                  className="seller_action_btn seller_action_btn_danger"
                                  title="Delete"
                                >
                                  <Trash2 size={16} />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </div>
              </div>
            </section>

            {/* Recent Orders */}
            <section className="seller_orders_section">
              <div className="seller_card">
                <div className="seller_card_header">
                  <h2 className="seller_card_title">Recent Orders</h2>
                  <button
                    onClick={handleViewAllOrders}
                    className="seller_view_all_btn"
                  >
                    View All
                    <ChevronRight size={16} />
                  </button>
                </div>
                <div className="seller_card_body">
                  {recentOrders.length === 0 ? (
                    <div className="seller_empty_state">
                      <div className="seller_empty_icon">
                        <ShoppingCart size={48} />
                      </div>
                      <h3 className="seller_empty_title">No Orders Yet</h3>
                      <p className="seller_empty_text">
                        When customers place orders, they'll appear here.
                      </p>
                    </div>
                  ) : (
                    <div className="seller_orders_list">
                      {recentOrders.map((order) => (
                        <div key={order.id} className="seller_order_item">
                          <div className="seller_order_info">
                            <p className="seller_order_id">{order.id}</p>
                            <p className="seller_order_customer">
                              {order.customer}
                            </p>
                            <p className="seller_order_product">
                              {order.product}
                            </p>
                          </div>
                          <div className="seller_order_right">
                            <p className="seller_order_amount">
                              {order.amount}
                            </p>
                            <span
                              className={`seller_order_status seller_order_status_${order.status.toLowerCase()}`}
                            >
                              {order.status}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </section>
          </div>

          {/* Quick Actions Section */}
          <section className="seller_quick_actions">
            <div className="seller_quick_card">
              <div className="seller_quick_header">
                <AlertCircle size={20} />
                <h3>Quick Tips for Sellers</h3>
              </div>
              <div className="seller_quick_list">
                <div className="seller_quick_item">
                  <span>📸</span>
                  <span>Add high-quality product images</span>
                </div>
                <div className="seller_quick_item">
                  <span>🏷️</span>
                  <span>Update product descriptions regularly</span>
                </div>
                <div className="seller_quick_item">
                  <span>📦</span>
                  <span>Keep stock information accurate</span>
                </div>
              </div>
            </div>
          </section>
        </main>
      </div>
    </>
  );
};

export { SellerDashboard };
