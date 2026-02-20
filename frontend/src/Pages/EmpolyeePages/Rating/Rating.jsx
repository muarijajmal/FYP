import React from "react";
import "./Rating.css"

const Rating = () => {
  return (
    <>
      <main className="rating-page">
        {/* Page Header */}
        <section className="rating-header">
          <h2>Performance & Ratings</h2>
          <p>Your work quality and customer feedback overview</p>
        </section>

        {/* Overall Rating */}
        <section className="overall-rating">
          <div className="rating-score">
            <h1>4.6</h1>
            <div className="stars">⭐⭐⭐⭐☆</div>
            <p>Based on 120 Reviews</p>
          </div>

          <div className="rating-breakdown">
            <div className="rating-row">
              <span>5 Stars</span>
              <div className="bar">
                <div className="fill five"></div>
              </div>
            </div>

            <div className="rating-row">
              <span>4 Stars</span>
              <div className="bar">
                <div className="fill four"></div>
              </div>
            </div>

            <div className="rating-row">
              <span>3 Stars</span>
              <div className="bar">
                <div className="fill three"></div>
              </div>
            </div>
          </div>
        </section>

        {/* Target Achievement */}
        <section className="target-section">
          <h3>Target Achievement</h3>
          <ul>
            <li>
              <strong>Monthly Jobs Target:</strong> 30 Jobs
            </li>
            <li>
              <strong>Completed:</strong> 27 Jobs
            </li>
            <li>
              <strong>Completion Rate:</strong> 90%
            </li>
          </ul>
        </section>

        {/* Performance Highlights */}
        <section className="performance-highlights">
          <h3>Performance Highlights</h3>
          <ul>
            <li>✔ Always on-time arrival</li>
            <li>✔ Excellent cleaning quality</li>
            <li>✔ Positive customer behavior feedback</li>
          </ul>
        </section>

        {/* Client Feedback */}
        <section className="feedback-section">
          <h3>Client Feedback</h3>

          <article className="feedback-card">
            <h4>Mrs. Sana</h4>
            <div className="stars">⭐⭐⭐⭐⭐</div>
            <p>Very professional and punctual. Highly recommended!</p>
          </article>

          <article className="feedback-card">
            <h4>Mr. Ahmed</h4>
            <div className="stars">⭐⭐⭐⭐</div>
            <p>Good service, but arrived 10 minutes late.</p>
          </article>
        </section>
      </main>
    </>
  );
};

export { Rating };
