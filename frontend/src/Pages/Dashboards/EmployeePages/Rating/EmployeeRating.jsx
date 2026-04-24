// EmployeeRating.jsx
import React from "react";
import { Star, TrendingUp, Award, ThumbsUp, MessageCircle } from "lucide-react";
import "./EmployeeRating.css";
import { EmpSideBar } from "../../../../Components/Dashboard_Components/EmpolyeeDashboard/SideBarEmployee/EmpSideBar";

const EmployeeRating = () => {
  const overallRating = {
    average: 4.9,
    total: 156,
    breakdown: [
      { stars: 5, count: 132, percentage: 85 },
      { stars: 4, count: 18, percentage: 12 },
      { stars: 3, count: 4, percentage: 2 },
      { stars: 2, count: 1, percentage: 1 },
      { stars: 1, count: 1, percentage: 0 },
    ],
  };

  const reviews = [
    {
      id: 1,
      customer: "Sarah Johnson",
      rating: 5,
      date: "March 1, 2026",
      comment:
        "Excellent service! Very thorough and professional. My home looks amazing!",
      service: "Residential Cleaning",
    },
    {
      id: 2,
      customer: "Mike Chen",
      rating: 5,
      date: "Feb 28, 2026",
      comment:
        "Great job on the deep cleaning. Attention to detail was outstanding.",
      service: "Deep Cleaning",
    },
    {
      id: 3,
      customer: "Emma Wilson",
      rating: 5,
      date: "Feb 25, 2026",
      comment: "Always reliable and does a fantastic job. Highly recommend!",
      service: "Residential Cleaning",
    },
    {
      id: 4,
      customer: "Tech Corp",
      rating: 4,
      date: "Feb 22, 2026",
      comment: "Good work overall. Office was clean and well-maintained.",
      service: "Office Cleaning",
    },
    {
      id: 5,
      customer: "Lisa Anderson",
      rating: 5,
      date: "Feb 20, 2026",
      comment: "Professional and efficient. Will definitely book again!",
      service: "Residential Cleaning",
    },
  ];

  // Placeholder functionality
  const handleViewAllReviews = () => {
    alert(
      "Functionality: View all reviews - This would show complete review history.",
    );
  };

  const handleFilterReviews = () => {
    alert(
      "Functionality: Filter reviews - This would filter by rating or service type.",
    );
  };

  return (
    <>
      <div className="employee_rating">
        <main className="employee_rating_main">
          <header className="employee_rating_header">
            <h1 className="employee_rating_title">Ratings & Reviews</h1>
            <p className="employee_rating_subtitle">
              See what your customers are saying about your service
            </p>
          </header>

          {/* Overall Rating Section */}
          <section className="employee_rating_overall">
            <div className="employee_card employee_card_large">
              <div className="employee_rating_stats">
                {/* Average Rating */}
                <div className="employee_rating_average">
                  <div className="employee_rating_average_number">
                    {overallRating.average}
                  </div>
                  <div className="employee_rating_stars">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`employee_star ${
                          i < Math.floor(overallRating.average)
                            ? "employee_star_filled"
                            : "employee_star_empty"
                        }`}
                      />
                    ))}
                  </div>
                  <p className="employee_rating_total">
                    Based on {overallRating.total} reviews
                  </p>
                </div>

                {/* Rating Breakdown */}
                <div className="employee_rating_breakdown">
                  <h3 className="employee_rating_breakdown_title">
                    Rating Breakdown
                  </h3>
                  <div className="employee_rating_bars">
                    {overallRating.breakdown.map((item) => (
                      <div
                        key={item.stars}
                        className="employee_rating_bar_item"
                      >
                        <div className="employee_rating_bar_label">
                          <span className="employee_rating_bar_stars">
                            {item.stars}
                          </span>
                          <Star className="employee_star_small employee_star_filled" />
                        </div>
                        <div className="employee_rating_bar_track">
                          <div
                            className="employee_rating_bar_fill"
                            style={{ width: `${item.percentage}%` }}
                          ></div>
                        </div>
                        <span className="employee_rating_bar_count">
                          {item.count} ({item.percentage}%)
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Performance Insight */}
                <div className="employee_rating_insight">
                  <div className="employee_rating_insight_header">
                    <TrendingUp className="employee_icon_green" />
                    <span className="employee_rating_insight_title">
                      Excellent Performance!
                    </span>
                  </div>
                  <p className="employee_rating_insight_text">
                    You're in the top 10% of service providers. Keep up the
                    great work!
                  </p>
                  <div className="employee_rating_badges">
                    <div className="employee_badge">
                      <Award className="employee_badge_icon" />
                      <span>Top Rated</span>
                    </div>
                    <div className="employee_badge">
                      <ThumbsUp className="employee_badge_icon" />
                      <span>98% Satisfaction</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Customer Reviews Section */}
          <section className="employee_reviews">
            <div className="employee_card">
              <div className="employee_card_header">
                <div className="employee_card_header_left">
                  <h2 className="employee_card_title">Customer Reviews</h2>
                  <span className="employee_review_count">
                    {reviews.length} reviews
                  </span>
                </div>
                <div className="employee_card_header_actions">
                  <button
                    className="employee_btn employee_btn_outline"
                    onClick={handleFilterReviews}
                  >
                    Filter Reviews
                  </button>
                  <button
                    className="employee_btn employee_btn_primary"
                    onClick={handleViewAllReviews}
                  >
                    View All
                  </button>
                </div>
              </div>
              <div className="employee_reviews_list">
                {reviews.map((review) => (
                  <article key={review.id} className="employee_review_item">
                    <div className="employee_review_header">
                      <div className="employee_review_user">
                        <div className="employee_review_avatar">
                          <span>{review.customer.charAt(0)}</span>
                        </div>
                        <div>
                          <h3 className="employee_review_customer">
                            {review.customer}
                          </h3>
                          <div className="employee_review_meta">
                            <div className="employee_review_stars">
                              {[...Array(5)].map((_, i) => (
                                <Star
                                  key={i}
                                  className={`employee_star_small ${
                                    i < review.rating
                                      ? "employee_star_filled"
                                      : "employee_star_empty"
                                  }`}
                                />
                              ))}
                            </div>
                            <span className="employee_review_service">
                              • {review.service}
                            </span>
                          </div>
                        </div>
                      </div>
                      <time className="employee_review_date">
                        {review.date}
                      </time>
                    </div>
                    <div className="employee_review_content">
                      <MessageCircle className="employee_review_quote_icon" />
                      <p className="employee_review_comment">
                        {review.comment}
                      </p>
                    </div>
                    <div className="employee_review_footer">
                      <button
                        className="employee_review_helpful"
                        onClick={() => alert("thank you")}
                      >
                        <ThumbsUp size={14} />
                        Helpful
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        </main>
      </div>
    </>
  );
};

export { EmployeeRating };
