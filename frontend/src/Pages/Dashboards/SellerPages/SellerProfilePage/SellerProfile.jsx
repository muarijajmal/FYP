import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import axios from "axios";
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
  X,
} from "lucide-react";
import "./SellerProfile.css";

// Zod Schema for validation
const sellerProfileSchema = z.object({
  storeName: z
    .string()
    .min(3, "Store name must be at least 3 characters")
    .max(50, "Store name is too long"),
  email: z.string().email("Invalid email address"),
  phone: z
    .string()
    .min(10, "Invalid phone number")
    .max(15, "Invalid phone number"),
  businessAddress: z.string().min(5, "Address must be at least 5 characters"),
  description: z
    .string()
    .min(20, "Description must be at least 20 characters")
    .max(500, "Description is too long"),
  category: z.string().min(2, "Category is required"),
  taxId: z.string().optional(),
});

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
  const [loading, setLoading] = useState(false);
  const [storeLogo, setStoreLogo] = useState(null);
  const [logoPreview, setLogoPreview] = useState(null);
  const [stats, setStats] = useState({
    totalProducts: 24,
    activeOrders: 8,
    storeRating: 4.8,
    memberSince: "2024",
  });

  // React Hook Form setup
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
    reset,
  } = useForm({
    resolver: zodResolver(sellerProfileSchema),
    defaultValues: formData,
  });

  // Set form values when formData changes
  useEffect(() => {
    reset(formData);
  }, [formData, reset]);

  // Fetch seller profile on component mount
  useEffect(() => {
    const fetchSellerProfile = async () => {
      try {
        const response = await axios.get(
          "http://localhost:5000/api/seller/profile",
        );
        if (response.data) {
          setFormData(response.data);
          reset(response.data);
          if (response.data.stats) {
            setStats(response.data.stats);
          }
        }
      } catch (error) {
        console.error("Error fetching seller profile:", error);
        // If no profile exists, create one with default values
        if (error.response?.status === 404) {
          try {
            const createResponse = await axios.post(
              "http://localhost:5000/api/seller/profile",
              formData,
            );
            if (createResponse.data.success) {
              setFormData(createResponse.data.data);
              reset(createResponse.data.data);
            }
          } catch (createError) {
            console.error("Error creating seller profile:", createError);
          }
        }
      }
    };

    fetchSellerProfile();
  }, []);

  // Fetch store statistics
  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await axios.get(
          "http://localhost:5000/api/seller/stats",
        );
        if (response.data) {
          setStats(response.data);
        }
      } catch (error) {
        console.error("Error fetching store stats:", error);
      }
    };

    fetchStats();
  }, []);

  // Handle form submission
  const onSubmit = async (data) => {
    setLoading(true);

    try {
      // Create FormData for logo upload
      const formDataToSend = new FormData();

      // Append all text fields
      Object.keys(data).forEach((key) => {
        formDataToSend.append(key, data[key]);
      });

      // Append logo if changed
      if (storeLogo) {
        formDataToSend.append("storeLogo", storeLogo);
      }

      // API Call - Update Profile
      const response = await axios.put(
        "http://localhost:5000/api/seller/profile",
        formDataToSend,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        },
      );

      if (response.data.success) {
        setFormData({
          ...data,
          ...response.data.data,
        });
        setSaved(true);
        setIsEditing(false);

        // Clear logo preview after save
        if (logoPreview) {
          URL.revokeObjectURL(logoPreview);
          setLogoPreview(null);
          setStoreLogo(null);
        }

        setTimeout(() => setSaved(false), 3000);
      }
    } catch (error) {
      console.error("Error updating profile:", error);
      alert(error.response?.data?.message || "Error updating profile");
    } finally {
      setLoading(false);
    }
  };

  // Handle form field changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
    setValue(name, value);
  };

  // Handle logo upload
  const handleLogoChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith("image/")) {
      alert("Please upload an image file");
      return;
    }

    // Validate file size (max 2MB)
    if (file.size > 2 * 1024 * 1024) {
      alert("Image size should be less than 2MB");
      return;
    }

    setStoreLogo(file);
    const imageURL = URL.createObjectURL(file);
    setLogoPreview(imageURL);
  };

  // Handle cancel edit
  const handleCancel = () => {
    setIsEditing(false);
    reset(formData);
    if (logoPreview) {
      URL.revokeObjectURL(logoPreview);
      setLogoPreview(null);
      setStoreLogo(null);
    }
  };

  const categories = [
    "Home Decor",
    "Food & Treats",
    "Art & Crafts",
    "Beauty & Wellness",
    "Accessories",
    "Electronics",
    "Clothing",
    "Books",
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
                    {logoPreview ? (
                      <img
                        src={logoPreview}
                        alt="Store Logo"
                        className="seller_store_logo"
                      />
                    ) : (
                      <Store size={40} />
                    )}
                  </div>
                  {isEditing && (
                    <label className="seller_avatar_edit_btn">
                      <Camera size={16} />
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleLogoChange}
                        hidden
                      />
                    </label>
                  )}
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
                  <button
                    onClick={() => setIsEditing(true)}
                    className="seller_edit_btn"
                  >
                    Edit Profile
                  </button>
                )}
              </div>

              {/* Profile Form */}
              <form onSubmit={handleSubmit(onSubmit)}>
                <div className="seller_form_grid">
                  <div className="seller_form_group">
                    <label className="seller_form_label">
                      <Store size={16} />
                      Store Name *
                    </label>
                    {isEditing ? (
                      <div>
                        <input
                          type="text"
                          name="storeName"
                          value={formData.storeName}
                          onChange={handleChange}
                          className={`seller_form_input ${errors.storeName ? "error-input" : ""}`}
                          required
                        />
                        {errors.storeName && (
                          <span className="error-msg">
                            {errors.storeName.message}
                          </span>
                        )}
                      </div>
                    ) : (
                      <p className="seller_form_value">{formData.storeName}</p>
                    )}
                  </div>

                  <div className="seller_form_group">
                    <label className="seller_form_label">
                      <Mail size={16} />
                      Email *
                    </label>
                    {isEditing ? (
                      <div>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          className={`seller_form_input ${errors.email ? "error-input" : ""}`}
                          required
                        />
                        {errors.email && (
                          <span className="error-msg">
                            {errors.email.message}
                          </span>
                        )}
                      </div>
                    ) : (
                      <p className="seller_form_value">{formData.email}</p>
                    )}
                  </div>

                  <div className="seller_form_group">
                    <label className="seller_form_label">
                      <Phone size={16} />
                      Phone *
                    </label>
                    {isEditing ? (
                      <div>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          className={`seller_form_input ${errors.phone ? "error-input" : ""}`}
                          required
                        />
                        {errors.phone && (
                          <span className="error-msg">
                            {errors.phone.message}
                          </span>
                        )}
                      </div>
                    ) : (
                      <p className="seller_form_value">{formData.phone}</p>
                    )}
                  </div>

                  <div className="seller_form_group">
                    <label className="seller_form_label">
                      <Tag size={16} />
                      Category *
                    </label>
                    {isEditing ? (
                      <div>
                        <select
                          name="category"
                          value={formData.category}
                          onChange={handleChange}
                          className={`seller_form_select ${errors.category ? "error-input" : ""}`}
                          required
                        >
                          {categories.map((cat) => (
                            <option key={cat} value={cat}>
                              {cat}
                            </option>
                          ))}
                        </select>
                        {errors.category && (
                          <span className="error-msg">
                            {errors.category.message}
                          </span>
                        )}
                      </div>
                    ) : (
                      <p className="seller_form_value">{formData.category}</p>
                    )}
                  </div>

                  <div className="seller_form_group_full">
                    <label className="seller_form_label">
                      <MapPin size={16} />
                      Business Address
                    </label>
                    {isEditing ? (
                      <div>
                        <input
                          type="text"
                          name="businessAddress"
                          value={formData.businessAddress}
                          onChange={handleChange}
                          className={`seller_form_input ${errors.businessAddress ? "error-input" : ""}`}
                        />
                        {errors.businessAddress && (
                          <span className="error-msg">
                            {errors.businessAddress.message}
                          </span>
                        )}
                      </div>
                    ) : (
                      <p className="seller_form_value">
                        {formData.businessAddress}
                      </p>
                    )}
                  </div>

                  <div className="seller_form_group_full">
                    <label className="seller_form_label">
                      Store Description
                    </label>
                    {isEditing ? (
                      <div>
                        <textarea
                          name="description"
                          value={formData.description}
                          onChange={handleChange}
                          rows={4}
                          className={`seller_form_textarea ${errors.description ? "error-input" : ""}`}
                          placeholder="Tell customers about your store..."
                        />
                        {errors.description && (
                          <span className="error-msg">
                            {errors.description.message}
                          </span>
                        )}
                      </div>
                    ) : (
                      <p className="seller_form_value">
                        {formData.description}
                      </p>
                    )}
                  </div>

                  <div className="seller_form_group">
                    <label className="seller_form_label">
                      <FileText size={16} />
                      Tax ID (Optional)
                    </label>
                    {isEditing ? (
                      <input
                        type="text"
                        name="taxId"
                        value={formData.taxId}
                        onChange={handleChange}
                        className="seller_form_input"
                      />
                    ) : (
                      <p className="seller_form_value">
                        {formData.taxId || "Not provided"}
                      </p>
                    )}
                  </div>
                </div>

                {isEditing && (
                  <div className="seller_form_actions">
                    <button
                      type="submit"
                      className="seller_save_btn"
                      disabled={loading}
                    >
                      {loading ? (
                        "Saving..."
                      ) : (
                        <>
                          <Save size={18} />
                          Save Changes
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={handleCancel}
                      className="seller_cancel_btn"
                    >
                      <X size={18} />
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
                    <p className="seller_stat_value">{stats.totalProducts}</p>
                  </div>
                </div>
                <div className="seller_stat_item">
                  <div className="seller_stat_icon_wrapper">
                    <Package size={20} />
                  </div>
                  <div>
                    <p className="seller_stat_label">Active Orders</p>
                    <p className="seller_stat_value">{stats.activeOrders}</p>
                  </div>
                </div>
                <div className="seller_stat_item">
                  <div className="seller_stat_icon_wrapper">
                    <Star size={20} />
                  </div>
                  <div>
                    <p className="seller_stat_label">Store Rating</p>
                    <p className="seller_stat_value">
                      {stats.storeRating}{" "}
                      <Star size={14} color="#f59e0b" fill="#f59e0b" />
                    </p>
                  </div>
                </div>
                <div className="seller_stat_item">
                  <div className="seller_stat_icon_wrapper">
                    <Calendar size={20} />
                  </div>
                  <div>
                    <p className="seller_stat_label">Member Since</p>
                    <p className="seller_stat_value">{stats.memberSince}</p>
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
