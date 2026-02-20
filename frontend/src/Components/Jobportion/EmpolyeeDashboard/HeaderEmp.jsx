import React from "react";

const HeaderEmp = () => {
  return (
    <>
      <section className="dashboard-header">
        <div>
          <h2>Welcome Back, Muarij 👋</h2>
          <p>Here is your daily overview</p>
        </div>

        <div className="header-right">
          <button className="notification-btn">🔔</button>
          <img
            src="https://via.placeholder.com/45"
            alt="profile"
            className="header-profile"
          />
        </div>
      </section>
    </>
  );
};

export { HeaderEmp };
