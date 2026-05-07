import React from "react";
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
} from "lucide-react";
import "./ClientProfile.css";

const profileSchema = z.object({
  fullName: z.string().min(2, "Name is too short").max(50),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(10, "Invalid phone number"),
  address: z.string().min(5, "Address must be more detailed"),
  bio: z.string().max(200).optional(),
});

const ClientProfile = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      fullName: "John Smith",
      email: "john.smith@example.com",
      phone: "+1 555 123 4567",
      address: "123 Elite District, NY",
      bio: "Home owner looking for reliable cleaning and maintenance services.",
    },
  });

  const onSubmit = async (data) => {
    // BACKEND INTEGRATION POINT
    console.log("Saving Profile:", data);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    alert("Profile successfuly updated!");
    return;
  };

  return (
    <div className="profile-page">
      <div className="profile-header">
        <div className="profile-avatar-container">
          <div className="profile-avatar">JS</div>
          <button className="avatar-edit">
            <Camera size={16} />
          </button>
        </div>
        <div className="profile-intro">
          <h1>My Profile</h1>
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
                <input
                  {...register("fullName")}
                  className={errors.fullName ? "error" : ""}
                />
                {errors.fullName && (
                  <span className="error-msg">{errors.fullName.message}</span>
                )}
              </div>
              <div className="input-group">
                <label>
                  <Mail size={14} /> Email Address
                </label>
                <input
                  {...register("email")}
                  className={errors.email ? "error" : ""}
                />
                {errors.email && (
                  <span className="error-msg">{errors.email.message}</span>
                )}
              </div>
              <div className="input-group">
                <label>
                  <Phone size={14} /> Contact Number
                </label>
                <input
                  {...register("phone")}
                  className={errors.phone ? "error" : ""}
                />
                {errors.phone && (
                  <span className="error-msg">{errors.phone.message}</span>
                )}
              </div>
              <div className="input-group">
                <label>
                  <MapPin size={14} /> Default Address
                </label>
                <input
                  {...register("address")}
                  className={errors.address ? "error" : ""}
                />
                {errors.address && (
                  <span className="error-msg">{errors.address.message}</span>
                )}
              </div>
            </div>
          </div>

          <div className="form-card">
            <h2>Additional Details</h2>
            <div className="input-group full">
              <label>Professional Bio / Notes</label>
              <br />
              <textarea
                {...register("bio")}
                placeholder="Write something about yourself..."
                rows={4}
              />
              {errors.bio && (
                <span className="error-msg">{errors.bio.message}</span>
              )}
            </div>
          </div>
        </div>

        <div className="footer-actions">
          <button
            type="submit"
            className="primary-save"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              "Updating..."
            ) : (
              <>
                <Save size={18} /> Save Changes
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export { ClientProfile };
