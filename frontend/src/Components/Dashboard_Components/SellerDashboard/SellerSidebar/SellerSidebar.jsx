import React from "react";

const SellerSidebar = () => {
  return (
    <>
      {/* Mobile Toggle Button */}
      <button
        onClick={() => setIsMobileOpen(!isMobileOpen)}
        className="seller_mobile_toggle"
      >
        {isMobileOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Mobile Overlay */}
      {isMobileOpen && (
        <div
          className="seller_mobile_overlay"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`seller_sidebar ${isMobileOpen ? "mobile_open" : ""}`}>
        <div className="seller_sidebar_container">
          {/* Header */}
          <div className="seller_sidebar_header">
            <div className="seller_logo">
              <Store className="seller_logo_icon" />
              <div>
                <h2 className="seller_logo_title">Seller Portal</h2>
                <p className="seller_logo_subtitle">Manage your store</p>
              </div>
            </div>
          </div>

          {/* Navigation Menu */}
          <nav className="seller_sidebar_nav">
            <ul className="seller_nav_list">
              {menuItems.map((item) => {
                const Icon = item.icon;
                const active = isActive(item.path);
                return (
                  <li key={item.path}>
                    <Link
                      to={item.path}
                      onClick={() => setIsMobileOpen(false)}
                      className={`seller_nav_link ${active ? "active" : ""}`}
                    >
                      <Icon size={20} />
                      <span>{item.label}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Logout Button */}
          <div className="seller_sidebar_footer">
            <button onClick={handleLogout} className="seller_logout_btn">
              <LogOut size={20} />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};

export { SellerSidebar };
