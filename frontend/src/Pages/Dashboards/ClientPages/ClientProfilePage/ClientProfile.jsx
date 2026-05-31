import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
  User,
  Mail,
  Phone,
  MapPin,
  Save,
  Camera,
  ShieldCheck,
  Edit2,
  X,
} from "lucide-react";
import "./ClientProfile.css";
import { toast } from "react-toastify";
import axios from "axios";
import { backend_Url } from "../../../../../Config";

const profileSchema = z.object({
  fullName: z.string().min(2, "Name is too short").max(50),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(10, "Invalid phone number"),
  address: z.string().min(5, "Address must be more detailed"),
  bio: z.string().max(200).optional(),
});

const EMPTY_PROFILE = {
  fullName: "",
  profileImage: "",
  email: "",
  phone: "",
  address: "",
  bio: "",
};

const ClientProfile = () => {
  const [profile, setProfile] = useState(EMPTY_PROFILE);
  const [edit, setEdit] = useState(false);
  const [imageFile, setImageFile] = useState(null);
  const [profileExists, setProfileExists] = useState(false);
  const [fetching, setFetching] = useState(true);

  const getToken = () => localStorage.getItem("token");

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(profileSchema),
    defaultValues: EMPTY_PROFILE,
  });

  // Set form values when profile changes
  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    setFetching(true);
    try {
      const token = getToken();
      if (!token) {
        toast.error("plaese login first");
        return;
      }

      const res = await axios.get(`${backend_Url}/api/client/profile`, {
        headers: { "x-auth-token": token },
      });

      console.log("Fetch response:", res.data); // ✅ Debug

      if (res.data) {
        const data = res.data;
        console.log("Received response:", data);
        console.log("FullName from API:", data.data.fullName);
        console.log("Email from API:", data.data.profileImage);
        setProfile(data.data);
        reset(data.data);
        setProfileExists(true);
        setEdit(false);
      } else {
        console.log("No profile found");
      }
    } catch (error) {
      if (error.res?.status === 404) {
        // Profile doesn't exist - show create form
        setProfileExists(false);
        setProfile(EMPTY_PROFILE);
        reset(EMPTY_PROFILE);
        setEdit(true); // ✅ Auto-enable edit mode for new profile
      } else {
        console.error("Error fetching profile:", error);
        toast.error("Failed to load profile");
      }
    }
  };

  const onSubmit = async (data) => {
    try {
      const token = getToken();
      if (!token) {
        toast.error("Please login first");
        return;
      }

      const formData = new FormData();
      formData.append("fullName", data.fullName);
      formData.append("email", data.email);
      formData.append("phone", data.phone);
      formData.append("address", data.address);
      formData.append("bio", data.bio || "");

      if (imageFile) {
        formData.append("profileImage", imageFile);
      }

      let res;

      if (profileExists) {
        res = await axios.put(`${backend_Url}/api/client/profile`, formData, {
          headers: {
            "x-auth-token": token,
            "Content-Type": "multipart/form-data",
          },
        });
      } else {
        console.log(data);

        res = await axios.post(`${backend_Url}/api/client/profile`, formData, {
          headers: {
            "x-auth-token": token,
            "Content-Type": "multipart/form-data",
          },
        });
      }
      if (res.data.success) {
        const updatedProfile = res.data.data;
        setProfile(updatedProfile);
        reset(updatedProfile);
        setProfileExists(true);
        setEdit(false);
        setImageFile(null);
        toast.success(
          profileExists
            ? "Profile updated successfully!"
            : "Profile created successfully!",
        );
      }
    } catch (error) {
      console.error("Error saving profile:", error);
      const errorMsg = error.res?.data?.message || "Error saving profile";
      toast.error(errorMsg);
    }
  };

  const handleEdit = () => {
    setEdit(true);
  };

  // Handle image upload
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith("image/")) {
      alert("Please upload an image file");
      return;
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      alert("Image size should be less than 5MB");
      return;
    }

    setImageFile(file);
    const imageURL = URL.createObjectURL(file);
    setProfile((prev) => ({
      ...prev,
      profileImage: imageURL,
    }));
  };
  // Handle cancel edit
  const handleCancel = () => {
    setEdit(false);
    reset(profile);
    setImageFile(null);
  };

  return (
    <div className="profile-page">
      <div className="profile-header">
        <div className="profile-avatar-container">
          <div className="profile-avatar">
            {profile.profileImage && (
              <img
                src={`${backend_Url}${profile.profileImage}`}
                alt="Profile"
              />
            )}
          </div>
          {edit && (
            <label className="avatar-edit">
              <Camera size={16} />
              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                hidden
              />
            </label>
          )}
        </div>
        <div className="profile-intro">
          <h1>{profile.fullName}</h1>
          <div className="badge-verified">
            <ShieldCheck size={14} /> Verified Account
          </div>
        </div>
      </div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="profile-form-container"
      >
        <div className="form-sections">
          <div className="form-card">
            <h2>Personal Information</h2>
            <div className="input-grid">
              <div className="input-group">
                <label>
                  <User size={14} /> Full Name
                </label>
                {edit ? (
                  <>
                    <input
                      type="text"
                      {...register("fullName")}
                      className={errors.fullName ? "error" : ""}
                    />
                    {errors.fullName && (
                      <span className="error-msg">
                        {errors.fullName.message}
                      </span>
                    )}
                  </>
                ) : (
                  <span>{profile.fullName}</span>
                )}
              </div>
              <div className="input-group">
                <label>
                  <Mail size={14} /> Email Address
                </label>
                {edit ? (
                  <>
                    <input
                      type="text"
                      {...register("email")}
                      className={errors.email ? "error" : ""}
                    />
                    {errors.email && (
                      <span className="error-msg">{errors.email.message}</span>
                    )}
                  </>
                ) : (
                  <span>{profile.email}</span>
                )}
              </div>
              <div className="input-group">
                <label>
                  <Phone size={14} /> Contact Number
                </label>
                {edit ? (
                  <>
                    <input
                      type="text"
                      {...register("phone")}
                      className={errors.phone ? "error" : ""}
                    />

                    {errors.phone && (
                      <span className="error-msg">{errors.phone.message}</span>
                    )}
                  </>
                ) : (
                  <span>{profile.phone}</span>
                )}
              </div>
              <div className="input-group">
                <label>
                  <MapPin size={14} /> Default Address
                </label>
                {edit ? (
                  <>
                    <input
                      type="text"
                      {...register("address")}
                      className={errors.address ? "error" : ""}
                    />
                    {errors.address && (
                      <span className="error-msg">
                        {errors.address.message}
                      </span>
                    )}
                  </>
                ) : (
                  <span>{profile.address}</span>
                )}
              </div>
            </div>
          </div>

          <div className="form-card">
            <h2>Additional Details</h2>
            <div className="input-group full">
              <label>Professional Bio / Notes</label>
              <br />
              {edit ? (
                <>
                  <textarea
                    type="text"
                    {...register("bio")}
                    placeholder="Write something about yourself..."
                    rows={4}
                  />
                  {errors.bio && (
                    <span className="error-msg">{errors.bio.message}</span>
                  )}
                </>
              ) : (
                <span>{profile.bio}</span>
              )}
            </div>
          </div>
        </div>

        <div className="footer-actions">
          {edit ? (
            // ✅ Edit Mode ON - Save aur Cancel button
            <>
              <button
                type="button"
                onClick={handleCancel}
                className="primary-save"
                disabled={isSubmitting}
              >
                <X size={18} /> Cancel
              </button>
              <button
                type="submit"
                className="primary-save"
                disabled={isSubmitting}
              >
                <Save size={18} /> {isSubmitting ? "Saving..." : "Save Changes"}
              </button>
            </>
          ) : (
            // ✅ Edit Mode OFF - Sirf Edit button (agar profile exists)
            <button type="button" onClick={handleEdit} className="primary-save">
              <Edit2 size={18} /> Edit Profile
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export { ClientProfile };
