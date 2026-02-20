import React from "react";
import "./JobList.css"

const JobList = () => {
  return (
    <>
      <main className="job-page">
        {/* Page Header */}
        <section className="job-header">
          <h2>Available Jobs</h2>
          <p>Jobs related to your registered skills</p>
        </section>

        {/* Job Cards Section */}
        <section className="job-list">
          <article className="job-card">
            <h3 className="job-title">Home Deep Cleaning</h3>

            <div className="job-info">
              <p>
                <strong>Posted On:</strong> 18 Feb 2026
              </p>
              <p>
                <strong>Expired On:</strong> 20 Feb 2026
              </p>
              <p>
                <strong>Status:</strong>{" "}
                <span className="status available">Available</span>
              </p>
            </div>

            <div className="job-actions">
              <button className="view-btn">View Details</button>
            </div>
          </article>

          <article className="job-card">
            <h3 className="job-title">Kitchen Cleaning Service</h3>

            <div className="job-info">
              <p>
                <strong>Posted On:</strong> 17 Feb 2026
              </p>
              <p>
                <strong>Expired On:</strong> 19 Feb 2026
              </p>
              <p>
                <strong>Status:</strong>{" "}
                <span className="status booked">Booked</span>
              </p>
            </div>

            <div className="job-actions">
              <button className="view-btn">View Details</button>
            </div>
          </article>
        </section>

        {/* Job Detail Card (When title clicked) */}
        <section className="job-detail-card">
          <h3>Home Deep Cleaning - Job Details</h3>

          <div className="detail-grid">
            <p>
              <strong>Date:</strong> 20 Feb 2026
            </p>
            <p>
              <strong>Time:</strong> 10:00 AM
            </p>
            <p>
              <strong>Service:</strong> Full House Cleaning
            </p>
            <p>
              <strong>Duration:</strong> 3 Hours
            </p>
            <p>
              <strong>Client Name:</strong> Mrs. Sana
            </p>
            <p>
              <strong>Client Phone:</strong> 0300-1234567
            </p>
            <p>
              <strong>Address:</strong> Model Town, Lahore
            </p>
            <p>
              <strong>Special Instructions:</strong> Please bring vacuum
              cleaner.
            </p>
          </div>

          <div className="detail-buttons">
            <button className="start-btn">Start Job</button>
            <button className="cancel-btn">Cancel Job</button>
            <button className="reschedule-btn">Reschedule</button>
          </div>
        </section>
      </main>
    </>
  );
};

export { JobList };
