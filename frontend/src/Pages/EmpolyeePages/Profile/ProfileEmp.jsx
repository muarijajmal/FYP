import React from "react";
import "./ProfileEmp.css";

const ProfileEmp = () => {
  return (
    <>
      <main className="profile-page">
        {/* Cover Section */}
        <section className="profile-cover"></section>

        {/* Profile Header */}
        <section className="profile-header">
          <div className="profile-image-wrapper">
            <img
              src="/serviesphoto/male1.jpg"
              alt="Employee"
              className="profile-image"
            />
          </div>

          <div className="profile-basic-info">
            <h2>abc</h2>
            <p>Professional Home Cleaner</p>
            <span className="status available">Available for Work</span>
          </div>
        </section>

        {/* Profile Details */}
        <section className="profile-details">
          {/* Personal Details */}
          <article className="profile-card">
            <h3>Personal Information</h3>
            <ul>
              <li>
                <strong>Full Name:</strong> Ahmed Ali
              </li>
              <li>
                <strong>Date of Birth:</strong> 15 June 1995
              </li>
              <li>
                <strong>CNIC:</strong> 35202-1234567-8
              </li>
              <li>
                <strong>Address:</strong> Lahore, Pakistan
              </li>
            </ul>
          </article>

          {/* Contact Info */}
          <article className="profile-card">
            <h3>Contact Information</h3>
            <ul>
              <li>
                <strong>Phone:</strong> +92 300 1234567
              </li>
              <li>
                <strong>Email:</strong> ahmed@email.com
              </li>
              <li>
                <strong>Emergency Contact:</strong> +92 311 7654321
              </li>
            </ul>
          </article>
          {/* Service Details */}
          <article className="profile-card">
            <h3>Service Details</h3>
            <ul>
              <li>
                <strong>Service Category:</strong> House Cleaning
              </li>
              <li>
                <strong>Experience:</strong> 5 Years
              </li>
              <li>
                <strong>Service Area:</strong> Lahore
              </li>
              <li>
                <strong>Daily Charges:</strong> Rs. 2500
              </li>
            </ul>
          </article>

          {/* Skills / Services Offered */}
          <article className="profile-card">
            <h3>Services Offered</h3>
            <div className="skills-container">
              <span className="skill-badge">Deep Cleaning</span>
              <span className="skill-badge">Kitchen Cleaning</span>
              <span className="skill-badge">Bathroom Cleaning</span>
              <span className="skill-badge">Floor Polishing</span>
              <span className="skill-badge">Window Cleaning</span>
            </div>
          </article>
        </section>

        {/* Action Button */}
        <section className="profile-actions">
          <button className="update-profile-btn">Update Profile</button>
        </section>
      </main>
    </>
  );
};

export { ProfileEmp };
