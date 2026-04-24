import React, { useState } from "react";
import "./ProfileEmp.css";

const ProfileEmp = () => {
  const [profile, setProfile] = useState({
    fullName: "Ahmed Ali",
    dob: "15 June 1995",
    profileImage: "/serviesphoto/male1.jpg",
    cnic: "35202-1234567-8",
    address: "Lahore, Pakistan",
    phone: "+92 300 1234567",
    email: "ahmed@email.com",
    emergency: "+92 311 7654321",
    bio: "Professional Home Cleaner",
    category: "House Cleaning",
    experience: "5 Years",
    area: "Lahore",
    charges: "2500",
    skill: [
      "Deep Cleaning",
      "Kitchen Cleaning",
      "Bathroom Cleaning",
      "Floor Polishing",
      "Window Cleaning",
    ],
  });
  const [edit, setEdit] = useState(false);

  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value,
    });
  };

  const handleUpdate = () => {
    setEdit(false);
    alert("profile updated successfully");
  };

  const [newSkill, setNewSkill] = useState("");
  const handleAddSkill = () => {
    if (newSkill.trim() === "") return;

    setProfile({
      ...profile,
      skill: [...profile.skill, newSkill],
    });

    setNewSkill("");
  };
  const handleRemoveSkill = (index) => {
    const updatedSkills = profile.skill.filter((_, i) => i !== index);

    setProfile({
      ...profile,
      skill: updatedSkills,
    });
  };
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const imageURL = URL.createObjectURL(file);

    setProfile((prev) => ({
      ...prev,
      profileImage: imageURL,
    }));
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
              src={profile.profileImage}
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
        {/* Profile Details */}
        <section className="profile-details">
          {/* Personal Info */}
          <article className="profile-card">
            <h3>Personal Information</h3>

            <div className="field">
              <label>Full Name:</label>
              {edit ? (
                <input
                  type="text"
                  name="fullName"
                  value={profile.fullName}
                  onChange={handleChange}
                />
              ) : (
                <span>{profile.fullName}</span>
              )}
            </div>

            <div className="field">
              <label>Date of Birth:</label>
              {edit ? (
                <input
                  type="text"
                  name="dob"
                  value={profile.dob}
                  onChange={handleChange}
                />
              ) : (
                <span>{profile.dob}</span>
              )}
            </div>

            <div className="field">
              <label>CNIC:</label>
              {edit ? (
                <input
                  type="text"
                  name="cnic"
                  value={profile.cnic}
                  onChange={handleChange}
                />
              ) : (
                <span>{profile.cnic}</span>
              )}
            </div>

            <div className="field">
              <label>Address:</label>
              {edit ? (
                <input
                  type="text"
                  name="address"
                  value={profile.address}
                  onChange={handleChange}
                />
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
                  <input
                    type="text"
                    name={item}
                    value={profile[item]}
                    onChange={handleChange}
                  />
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
                <input
                  type="text"
                  name="category"
                  value={profile.category}
                  onChange={handleChange}
                />
              ) : (
                <span>{profile.category}</span>
              )}
            </div>
            <div className="field">
              <label>Service Area:</label>
              {edit ? (
                <input
                  type="text"
                  name="area"
                  value={profile.area}
                  onChange={handleChange}
                />
              ) : (
                <span>{profile.area}</span>
              )}
            </div>
            <div className="field">
              <label>Experience:</label>
              {edit ? (
                <input
                  type="text"
                  name="experience"
                  value={profile.experience}
                  onChange={handleChange}
                />
              ) : (
                <span>{profile.experience}</span>
              )}
            </div>
            <div className="field">
              <label>Daily Charges:</label>
              {edit ? (
                <input
                  type="text"
                  name="charges"
                  value={profile.charges}
                  onChange={handleChange}
                />
              ) : (
                <span>{profile.charges}</span>
              )}
            </div>
          </article>
          {/* Skills / Services Offered */}
          {/* Services Offered */}
          <article className="profile-card">
            <h3>Services Offered</h3>

            <div className="skills-container">
              {profile.skill.map((skill, index) => (
                <div key={index} className="skill-item">
                  <span className="skill-badge">{skill}</span>

                  {edit && (
                    <button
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
                <button onClick={handleAddSkill}>Add</button>
              </div>
            )}
          </article>
        </section>
        {/* Action Buttons */}
        <section className="profile-actions">
          {edit ? (
            <button onClick={handleUpdate} className="update-profile-btn">
              Save Changes
            </button>
          ) : (
            <button
              onClick={() => setEdit(true)}
              className="update-profile-btn"
            >
              Edit Profile
            </button>
          )}
        </section>
      </main>
    </>
  );
};

export { ProfileEmp };
