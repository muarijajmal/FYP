import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import axios from "axios";
import "./ProfileEmp.css";
import { backend_Url } from "../../../../../Config";
import { toast } from "react-toastify";

// Zod Schema for validation
const profileEmpSchema = z.object({
  fullName: z
    .string()
    .min(3, "Name must be at least 3 characters")
    .max(50, "Name is too long"),
  dob: z.string().min(1, "Date of birth is required"),
  cnic: z
    .string()
    .min(13, "Invalid CNIC format")
    .max(15, "Invalid CNIC format"),
  address: z.string().min(5, "Address must be at least 5 characters"),
  phone: z
    .string()
    .min(10, "Invalid phone number")
    .max(15, "Invalid phone number"),
  email: z.string().email("Invalid email address"),
  emergency: z.string().min(10, "Invalid emergency contact number"),
  bio: z
    .string()
    .min(5, "Bio must be at least 5 characters")
    .max(100, "Bio is too long"),
  category: z.string().min(2, "Category is required"),
  experience: z.string().min(1, "Experience is required"),
  area: z.string().min(2, "Service area is required"),
  charges: z.string().min(1, "Charges are required"),
});

const EMPTY_PROFILE = {
  fullName: "",
  dob: "",
  profileImage: "serviesphoto/male1.jpg",
  cnic: "",
  address: "",
  phone: "",
  email: "",
  emergency: "",
  bio: "",
  category: "",
  experience: "",
  area: "",
  charges: "",
  skills: [],
  status: "available",
};
const ProfileEmp = () => {
  const [profile, setProfile] = useState(EMPTY_PROFILE);
  const [edit, setEdit] = useState(false);
  const [newSkill, setNewSkill] = useState("");
  const [loading, setLoading] = useState(false);
  const [imageFile, setImageFile] = useState(null);
  const [profileExists, setProfileExists] = useState(false);

  const [fetching, setFetching] = useState(true);
  const getToken = () => localStorage.getItem("token");

  // React Hook Form setup
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
    reset,
  } = useForm({
    resolver: zodResolver(profileEmpSchema),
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
        toast.error("Please login first");
        return;
      }

      const response = await axios.get(`${backend_Url}/api/employee/profile`, {
        headers: { "x-auth-token": token },
      });

      if (response.data.success) {
        const data = response.data.data;
        setProfile(data);
        reset(data);
        setProfileExists(true);
      }
    } catch (error) {
      if (error.response?.status === 404) {
        // Profile doesn't exist - show create form
        setProfileExists(false);
        setProfile(EMPTY_PROFILE);
        reset(EMPTY_PROFILE);
        setEdit(true); // ✅ Auto-enable edit mode for new profile
      } else {
        console.error("Error fetching profile:", error);
        toast.error("Failed to load profile");
      }
    } finally {
      setFetching(false);
    }
  };

  // Handle form submission
  const onSubmit = async (data) => {
    setLoading(true);

    try {
      const token = getToken();
      if (!token) {
        toast.error("Please login first");
        return;
      }

      // Create FormData for image upload
      const formData = new FormData();

      // Append all text fields
      Object.keys(data).forEach((key) => {
        formData.append(key, data[key]);
      });

      // Append skills as JSON string
      formData.append("skills", JSON.stringify(profile.skills));

      // Append image if changed
      if (imageFile) {
        formData.append("profileImage", imageFile);
      }

      let response;

      // ✅ Check if profile exists
      if (profileExists) {
        // UPDATE existing profile
        response = await axios.put(
          `${backend_Url}/api/employee/profile`,
          formData,
          {
            headers: {
              "x-auth-token": token,
              "Content-Type": "multipart/form-data",
            },
          },
        );
      } else {
        // CREATE new profile
        response = await axios.post(
          `${backend_Url}/api/employee/profile`,
          formData,
          {
            headers: {
              "x-auth-token": token,
              "Content-Type": "multipart/form-data",
            },
          },
        );
      }

      if (response.data.success) {
        const updatedProfile = response.data.data;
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
      const errorMsg = error.response?.data?.message || "Error saving profile";
      toast.error(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  // Handle form field changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setProfile({
      ...profile,
      [name]: value,
    });
    setValue(name, value);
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

  // Handle add skill
  const handleAddSkill = () => {
    if (newSkill.trim() === "") return;

    setProfile({
      ...profile,
      skills: [...profile.skills, newSkill.trim()],
    });
    setNewSkill("");
  };

  // Handle remove skill
  const handleRemoveSkill = (index) => {
    const updatedSkills = profile.skills.filter((_, i) => i !== index);
    setProfile({
      ...profile,
      skills: updatedSkills,
    });
  };

  // Handle cancel edit
  const handleCancel = () => {
    setEdit(false);
    reset(profile);
    setImageFile(null);
  };

  return (
    <>
      <main className="profile-page">
        {/* Cover Section */}
        <section className="profile-cover"></section>

        {/* Profile Header */}
        <section className="profile-header">
          <div className="profile-image-wrapper">
            <img
              src={profile.profileImage || "serviesphoto/male1.jpg"}
              alt="Employee"
              className="profile-image"
            />
            {edit && (
              <label className="image-upload">
                Edit
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  hidden
                />
              </label>
            )}
          </div>

          <div className="profile-basic-info">
            <h2>{profile.fullName}</h2>
            <p>{profile.bio}</p>
            <span className="status available">Available for Work</span>
          </div>
        </section>

        {/* Profile Form */}
        <form onSubmit={handleSubmit(onSubmit)}>
          <section className="profile-details">
            {/* Personal Info */}
            <article className="profile-card">
              <h3>Personal Information</h3>

              <div className="field">
                <label>Full Name:</label>
                {edit ? (
                  <div>
                    <input
                      type="text"
                      name="fullName"
                      value={profile.fullName}
                      onChange={handleChange}
                      className={errors.fullName ? "error-input" : ""}
                    />
                    {errors.fullName && (
                      <span className="error-msg">
                        {errors.fullName.message}
                      </span>
                    )}
                  </div>
                ) : (
                  <span>{profile.fullName}</span>
                )}
              </div>

              <div className="field">
                <label>Date of Birth:</label>
                {edit ? (
                  <div>
                    <input
                      type="text"
                      name="dob"
                      value={profile.dob}
                      onChange={handleChange}
                      className={errors.dob ? "error-input" : ""}
                    />
                    {errors.dob && (
                      <span className="error-msg">{errors.dob.message}</span>
                    )}
                  </div>
                ) : (
                  <span>{profile.dob}</span>
                )}
              </div>

              <div className="field">
                <label>CNIC:</label>
                {edit ? (
                  <div>
                    <input
                      type="text"
                      name="cnic"
                      value={profile.cnic}
                      onChange={handleChange}
                      className={errors.cnic ? "error-input" : ""}
                    />
                    {errors.cnic && (
                      <span className="error-msg">{errors.cnic.message}</span>
                    )}
                  </div>
                ) : (
                  <span>{profile.cnic}</span>
                )}
              </div>

              <div className="field">
                <label>Address:</label>
                {edit ? (
                  <div>
                    <input
                      type="text"
                      name="address"
                      value={profile.address}
                      onChange={handleChange}
                      className={errors.address ? "error-input" : ""}
                    />
                    {errors.address && (
                      <span className="error-msg">
                        {errors.address.message}
                      </span>
                    )}
                  </div>
                ) : (
                  <span>{profile.address}</span>
                )}
              </div>
            </article>

            {/* Contact Info */}
            <article className="profile-card">
              <h3>Contact Information</h3>

              {["phone", "email", "emergency", "bio"].map((item) => (
                <div className="field" key={item}>
                  <label>{item.toUpperCase()}:</label>
                  {edit ? (
                    <div>
                      <input
                        type={item === "email" ? "email" : "text"}
                        name={item}
                        value={profile[item]}
                        onChange={handleChange}
                        className={errors[item] ? "error-input" : ""}
                      />
                      {errors[item] && (
                        <span className="error-msg">
                          {errors[item].message}
                        </span>
                      )}
                    </div>
                  ) : (
                    <span>{profile[item]}</span>
                  )}
                </div>
              ))}
            </article>

            {/* Service Details */}
            <article className="profile-card">
              <h3>Service Details</h3>

              <div className="field">
                <label>Service Category:</label>
                {edit ? (
                  <div>
                    <input
                      type="text"
                      name="category"
                      value={profile.category}
                      onChange={handleChange}
                      className={errors.category ? "error-input" : ""}
                    />
                    {errors.category && (
                      <span className="error-msg">
                        {errors.category.message}
                      </span>
                    )}
                  </div>
                ) : (
                  <span>{profile.category}</span>
                )}
              </div>

              <div className="field">
                <label>Service Area:</label>
                {edit ? (
                  <div>
                    <input
                      type="text"
                      name="area"
                      value={profile.area}
                      onChange={handleChange}
                      className={errors.area ? "error-input" : ""}
                    />
                    {errors.area && (
                      <span className="error-msg">{errors.area.message}</span>
                    )}
                  </div>
                ) : (
                  <span>{profile.area}</span>
                )}
              </div>

              <div className="field">
                <label>Experience:</label>
                {edit ? (
                  <div>
                    <input
                      type="text"
                      name="experience"
                      value={profile.experience}
                      onChange={handleChange}
                      className={errors.experience ? "error-input" : ""}
                    />
                    {errors.experience && (
                      <span className="error-msg">
                        {errors.experience.message}
                      </span>
                    )}
                  </div>
                ) : (
                  <span>{profile.experience}</span>
                )}
              </div>

              <div className="field">
                <label>Daily Charges (PKR):</label>
                {edit ? (
                  <div>
                    <input
                      type="text"
                      name="charges"
                      value={profile.charges}
                      onChange={handleChange}
                      className={errors.charges ? "error-input" : ""}
                    />
                    {errors.charges && (
                      <span className="error-msg">
                        {errors.charges.message}
                      </span>
                    )}
                  </div>
                ) : (
                  <span>Rs. {profile.charges}/day</span>
                )}
              </div>
            </article>

            {/* Skills / Services Offered */}
            <article className="profile-card">
              <h3>Services Offered</h3>

              <div className="skills-container">
                {profile.skills.map((skill, index) => (
                  <div key={index} className="skill-item">
                    <span className="skill-badge">{skill}</span>
                    {edit && (
                      <button
                        type="button"
                        className="remove-skill"
                        onClick={() => handleRemoveSkill(index)}
                      >
                        ✕
                      </button>
                    )}
                  </div>
                ))}
              </div>

              {edit && (
                <div className="add-skill-box">
                  <input
                    type="text"
                    placeholder="Add new skill"
                    value={newSkill}
                    onChange={(e) => setNewSkill(e.target.value)}
                  />
                  <button type="button" onClick={handleAddSkill}>
                    Add
                  </button>
                </div>
              )}
            </article>
          </section>

          {/* Action Buttons */}
          <section className="profile-actions">
            {edit ? (
              <div className="action-buttons">
                <button
                  type="submit"
                  className="update-profile-btn"
                  disabled={loading}
                >
                  {loading ? "Saving..." : "Save Changes"}
                </button>
                <button
                  type="button"
                  className="cancel-btn"
                  onClick={handleCancel}
                >
                  Cancel
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setEdit(true)}
                className="update-profile-btn"
              >
                Edit Profile
              </button>
            )}
          </section>
        </form>
      </main>
    </>
  );
};

export { ProfileEmp };
