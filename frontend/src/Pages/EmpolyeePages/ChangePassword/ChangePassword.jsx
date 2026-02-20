import React from "react";
import "./ChangePassword.css"

const ChangePassword = () => {
  return (
    <>
      <main className="change-password-page">
        <section className="change-password-card">
          <header className="card-header">
            <h2>Change Password</h2>
            <p>Please update your account password below:</p>
          </header>

          <form className="change-password-form">
            <div className="form-group">
              <label htmlFor="currentPassword">Current Password</label>
              <input
                type="password"
                id="currentPassword"
                placeholder="Enter current password"
              />
            </div>

            <div className="form-group">
              <label htmlFor="newPassword">New Password</label>
              <input
                type="password"
                id="newPassword"
                placeholder="Enter new password"
              />
            </div>

            <div className="form-group">
              <label htmlFor="confirmPassword">Confirm Password</label>
              <input
                type="password"
                id="confirmPassword"
                placeholder="Confirm new password"
              />
            </div>

            <div className="form-options">
              <label>
                <input type="checkbox" />
                Show Password
              </label>
            </div>

            <div className="form-actions">
              <button type="submit" className="update-btn">
                Update Password
              </button>
            </div>
          </form>
        </section>
      </main>
    </>
  );
};

export { ChangePassword };
