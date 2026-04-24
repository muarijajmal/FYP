import React, { useState } from "react";
import {
  Camera,
  Save,
  User,
  Mail,
  Phone,
  MapPin,
  Star,
  Calendar,
  CheckCircle,
  Edit2,
  TrendingUp,
  Clock
} from "lucide-react";
import "./ClientProfile.css";

const ClientProfile = () => {
  const [formData, setFormData] = useState({
    name: "John Smith",
    email: "john.smith@example.com",
    phone: "+1 (555) 234-5678",
    address: "789 Park Avenue, New York, NY 10021",
    preferences: "Regular weekly cleaning, eco-friendly products preferred",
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
  return (
    <>
      <main className="client_profile_main">
        <div className="client_profile_container">
          {/* Header */}
          <header className="client_profile_header">
            <h1 className="client_profile_title">My Profile</h1>
            <p className="client_profile_subtitle">
              Manage your personal information and preferences
            </p>
          </header>

          {/* Success Message */}
          {saved && (
            <div className="client_success_message">
              <CheckCircle size={18} />
              <span>Profile updated successfully!</span>
            </div>
          )}

          {/* Profile Card */}
          <div className="client_profile_card">
            {/* Profile Header */}
            <div className="client_profile_avatar_section">
              <div className="client_avatar_wrapper">
                <div className="client_avatar">
                  <span className="client_avatar_text">JS</span>
                </div>
                <button className="client_avatar_edit_btn">
                  <Camera size={16} />
                </button>
              </div>
              <div className="client_profile_info">
                <h2 className="client_profile_name">{formData.name}</h2>
                <p className="client_profile_email">{formData.email}</p>
                <div className="client_verified_badge">
                  <CheckCircle size={14} />
                  <span>Verified Account</span>
                </div>
              </div>
              {!isEditing && (
                <button onClick={handleEdit} className="client_edit_btn">
                  <Edit2 size={16} />
                  Edit Profile
                </button>
              )}
            </div>

            {/* Profile Form */}
            <form onSubmit={handleSubmit}>
              <div className="client_form_grid">
                <div className="client_form_group">
                  <label className="client_form_label">
                    <User size={16} />
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="client_form_input"
                    disabled={!isEditing}
                  />
                </div>

                <div className="client_form_group">
                  <label className="client_form_label">
                    <Mail size={16} />
                    Email
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="client_form_input"
                    disabled={!isEditing}
                  />
                </div>

                <div className="client_form_group">
                  <label className="client_form_label">
                    <Phone size={16} />
                    Phone
                  </label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                    className="client_form_input"
                    disabled={!isEditing}
                  />
                </div>

                <div className="client_form_group">
                  <label className="client_form_label">
                    <MapPin size={16} />
                    Address
                  </label>
                  <input
                    type="text"
                    value={formData.address}
                    onChange={(e) =>
                      setFormData({ ...formData, address: e.target.value })
                    }
                    className="client_form_input"
                    disabled={!isEditing}
                  />
                </div>

                <div className="client_form_group_full">
                  <label className="client_form_label">
                    Service Preferences
                  </label>
                  <textarea
                    value={formData.preferences}
                    onChange={(e) =>
                      setFormData({ ...formData, preferences: e.target.value })
                    }
                    rows={4}
                    className="client_form_textarea"
                    disabled={!isEditing}
                    placeholder="Tell us about your service preferences..."
                  />
                </div>
              </div>

              {isEditing && (
                <div className="client_form_actions">
                  <button type="submit" className="client_save_btn">
                    <Save size={18} />
                    Save Changes
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsEditing(false)}
                    className="client_cancel_btn"
                  >
                    Cancel
                  </button>
                </div>
              )}
            </form>
          </div>

          {/* Account Statistics */}
          <div className="client_stats_card">
            <div className="client_stats_header">
              <TrendingUp size={20} />
              <h2 className="client_stats_title">Account Statistics</h2>
            </div>
            <div className="client_stats_grid">
              <div className="client_stat_item">
                <div className="client_stat_icon_wrapper">
                  <Calendar size={20} />
                </div>
                <div>
                  <p className="client_stat_label">Total Bookings</p>
                  <p className="client_stat_value">24</p>
                </div>
              </div>
              <div className="client_stat_item">
                <div className="client_stat_icon_wrapper">
                  <Star size={20} />
                </div>
                <div>
                  <p className="client_stat_label">Active Services</p>
                  <p className="client_stat_value">3</p>
                </div>
              </div>
              <div className="client_stat_item">
                <div className="client_stat_icon_wrapper">
                  <Calendar size={20} />
                </div>
                <div>
                  <p className="client_stat_label">Member Since</p>
                  <p className="client_stat_value">2025</p>
                </div>
              </div>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="client_activity_card">
            <div className="client_activity_header">
              <Clock size={20} />
              <h2 className="client_activity_title">Recent Activity</h2>
            </div>
            <div className="client_activity_list">
              <div className="client_activity_item">
                <div className="client_activity_dot client_activity_dot_green"></div>
                <div>
                  <p className="client_activity_text">
                    Booking confirmed for Residential Cleaning
                  </p>
                  <span className="client_activity_time">2 days ago</span>
                </div>
              </div>
              <div className="client_activity_item">
                <div className="client_activity_dot client_activity_dot_blue"></div>
                <div>
                  <p className="client_activity_text">
                    Order delivered: Handmade Ceramic Vase
                  </p>
                  <span className="client_activity_time">5 days ago</span>
                </div>
              </div>
              <div className="client_activity_item">
                <div className="client_activity_dot client_activity_dot_purple"></div>
                <div>
                  <p className="client_activity_text">
                    Payment processed for order #MP-1235
                  </p>
                  <span className="client_activity_time">1 week ago</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
};

export { ClientProfile };
