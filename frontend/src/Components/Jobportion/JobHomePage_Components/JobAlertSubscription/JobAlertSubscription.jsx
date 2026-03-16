import React from "react";
import "./JobAlertSubscription.css";
import { Bell } from "lucide-react";

const JobAlertSubscription = () => {
  return (
    <>
      <section className="job-alert-section">
        <div className="job-alert-container">
          <Bell className="alert-icon" />

          <h2>Never Miss an Opportunity</h2>

          <p>
            Get instant notifications about new job postings matching your
            preferences. Be the first to apply and increase your chances!
          </p>

          <form className="alert-form">
            <input type="email" placeholder="Enter your email address" />

            <button type="submit">Subscribe</button>
          </form>
        </div>
      </section>
    </>
  );
};

export { JobAlertSubscription };
