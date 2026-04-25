import React, { useState } from "react";
import {
  Camera,
  Save,
  Store,
  Mail,
  Phone,
  MapPin,
  FileText,
  Tag,
  TrendingUp,
  Package,
  Star,
  Calendar,
  CheckCircle,
} from "lucide-react";
import "./SellerProfile.css";

const SellerProfile = () => {
  const [formData, setFormData] = useState({
    storeName: "Sarah's Handmade Crafts",
    email: "sarah@crafts.com",
    phone: "+1 (555) 987-6543",
    businessAddress: "456 Market Street, New York, NY",
    description:
      "Specializing in handmade ceramic pottery and home decor items. Each piece is carefully crafted with attention to detail.",
    category: "Home Decor",
    taxId: "12-3456789",
  });
  const [saved, setSaved] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSaved(true);
    setIsEditing(false);
    setTimeout(() => setSaved(false), 3000);
  };

  const handleEdit = () => {
    setIsEditing(true);
  };

  const categories = [
    "Home Decor",
    "Food & Treats",
    "Art & Crafts",
    "Beauty & Wellness",
    "Accessories",
  ];

  return (
    <>
      <div className="seller_profile">
        <main className="seller_profile_main">
          <div className="seller_profile_container">
            {/* Header */}
            <header className="seller_profile_header">
              <h1 className="seller_profile_title">Store Profile</h1>
              <p className="seller_profile_subtitle">
                Manage your store information and settings
              </p>
            </header>

            {/* Success Message */}
            {saved && (
              <div className="seller_success_message">
                <CheckCircle size={18} />
                <span>Profile updated successfully!</span>
              </div>
            )}

            {/* Profile Card */}
            <div className="seller_profile_card">
              {/* Store Header */}
              <div className="seller_store_header">
                <div className="seller_store_avatar_wrapper">
                  <div className="seller_store_avatar">
                    <Store size={40} />
                  </div>
                  <button className="seller_avatar_edit_btn">
                    <Camera size={16} />
                  </button>
                </div>
                <div className="seller_store_info">
                  <h2 className="seller_store_name">{formData.storeName}</h2>
                  <p className="seller_store_category">{formData.category}</p>
                  <div className="seller_verified_badge">
                    <CheckCircle size={14} />
                    <span>Verified Seller</span>
                  </div>
                </div>
                {!isEditing && (
                  <button onClick={handleEdit} className="seller_edit_btn">
                    Edit Profile
                  </button>
                )}
              </div>

              {/* Profile Form */}
              <form onSubmit={handleSubmit}>
                <div className="seller_form_grid">
                  <div className="seller_form_group">
                    <label className="seller_form_label">
                      <Store size={16} />
                      Store Name *
                    </label>
                    <input
                      type="text"
                      value={formData.storeName}
                      onChange={(e) =>
                        setFormData({ ...formData, storeName: e.target.value })
                      }
                      className="seller_form_input"
                      disabled={!isEditing}
                      required
                    />
                  </div>

                  <div className="seller_form_group">
                    <label className="seller_form_label">
                      <Mail size={16} />
                      Email *
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      className="seller_form_input"
                      disabled={!isEditing}
                      required
                    />
                  </div>

                  <div className="seller_form_group">
                    <label className="seller_form_label">
                      <Phone size={16} />
                      Phone *
                    </label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                      className="seller_form_input"
                      disabled={!isEditing}
                      required
                    />
                  </div>

                  <div className="seller_form_group">
                    <label className="seller_form_label">
                      <Tag size={16} />
                      Category *
                    </label>
                    <select
                      value={formData.category}
                      onChange={(e) =>
                        setFormData({ ...formData, category: e.target.value })
                      }
                      className="seller_form_select"
                      disabled={!isEditing}
                      required
                    >
                      {categories.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="seller_form_group_full">
                    <label className="seller_form_label">
                      <MapPin size={16} />
                      Business Address
                    </label>
                    <input
                      type="text"
                      value={formData.businessAddress}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          businessAddress: e.target.value,
                        })
                      }
                      className="seller_form_input"
                      disabled={!isEditing}
                    />
                  </div>

                  <div className="seller_form_group_full">
                    <label className="seller_form_label">
                      Store Description
                    </label>
                    <textarea
                      value={formData.description}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          description: e.target.value,
                        })
                      }
                      rows={4}
                      className="seller_form_textarea"
                      disabled={!isEditing}
                      placeholder="Tell customers about your store..."
                    />
                  </div>

                  <div className="seller_form_group">
                    <label className="seller_form_label">
                      <FileText size={16} />
                      Tax ID (Optional)
                    </label>
                    <input
                      type="text"
                      value={formData.taxId}
                      onChange={(e) =>
                        setFormData({ ...formData, taxId: e.target.value })
                      }
                      className="seller_form_input"
                      disabled={!isEditing}
                    />
                  </div>
                </div>

                {isEditing && (
                  <div className="seller_form_actions">
                    <button type="submit" className="seller_save_btn">
                      <Save size={18} />
                      Save Changes
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsEditing(false)}
                      className="seller_cancel_btn"
                    >
                      Cancel
                    </button>
                  </div>
                )}
              </form>
            </div>

            {/* Store Statistics */}
            <div className="seller_stats_card">
              <div className="seller_stats_header">
                <TrendingUp size={20} />
                <h2 className="seller_stats_title">Store Statistics</h2>
              </div>
              <div className="seller_stats_grid">
                <div className="seller_stat_item">
                  <div className="seller_stat_icon_wrapper">
                    <Package size={20} />
                  </div>
                  <div>
                    <p className="seller_stat_label">Total Products</p>
                    <p className="seller_stat_value">24</p>
                  </div>
                </div>
                <div className="seller_stat_item">
                  <div className="seller_stat_icon_wrapper">
                    <Package size={20} />
                  </div>
                  <div>
                    <p className="seller_stat_label">Active Orders</p>
                    <p className="seller_stat_value">8</p>
                  </div>
                </div>
                <div className="seller_stat_item">
                  <div className="seller_stat_icon_wrapper">
                    <Star size={20} />
                  </div>
                  <div>
                    <p className="seller_stat_label">Store Rating</p>
                    <p className="seller_stat_value">
                      4.8 <Star size={20} color="yellow" fill="yellow" />
                    </p>
                  </div>
                </div>
                <div className="seller_stat_item">
                  <div className="seller_stat_icon_wrapper">
                    <Calendar size={20} />
                  </div>
                  <div>
                    <p className="seller_stat_label">Member Since</p>
                    <p className="seller_stat_value">2024</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Tips */}
            <div className="seller_tips_card">
              <div className="seller_tips_header">
                <span>💡</span>
                <h3>Tips for Success</h3>
              </div>
              <div className="seller_tips_list">
                <div className="seller_tip_item">
                  📸 Add high-quality product images
                </div>
                <div className="seller_tip_item">
                  📝 Write detailed product descriptions
                </div>
                <div className="seller_tip_item">
                  ⭐ Respond to customer reviews
                </div>
                <div className="seller_tip_item">
                  🚚 Offer fast shipping options
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </>
  );
};

export { SellerProfile };
