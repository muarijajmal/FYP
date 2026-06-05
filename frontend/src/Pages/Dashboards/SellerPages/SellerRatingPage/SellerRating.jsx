import React, { useState } from "react";
import {
  Star,
  TrendingUp,
  Award,
  ThumbsUp,
  MessageCircle,
  Calendar,
  CheckCircle,
} from "lucide-react";
import "./SellerRating.css";

const SellerRating = () => {
  const overallRating = { average: 0, total: 0 };
  const [filter, setFilter] = useState("all");

  const reviews = [
    // {
    //   id: 1,
    //   customer: "Emily Johnson",
    //   rating: 5,
    //   date: "March 1, 2026",
    //   comment: "Beautiful ceramic vase! Exactly as described. Fast shipping.",
    //   product: "Ceramic Vase",
    // },
    // {
    //   id: 2,
    //   customer: "Mike Brown",
    //   rating: 5,
    //   date: "Feb 28, 2026",
    //   comment: "Love this pottery set. High quality craftsmanship.",
    //   product: "Pottery Set",
    // },
    // {
    //   id: 3,
    //   customer: "Sarah Wilson",
    //   rating: 4,
    //   date: "Feb 25, 2026",
    //   comment: "Great product, slightly smaller than expected but still nice.",
    //   product: "Wall Art",
    // },
    // {
    //   id: 4,
    //   customer: "David Chen",
    //   rating: 5,
    //   date: "Feb 22, 2026",
    //   comment: "Excellent seller! Item arrived well-packaged.",
    //   product: "Home Decor Bundle",
    // },
  ];

  const ratingBreakdown = [
    { stars: 0, count: 0, percentage: 0 },
    { stars: 0, count: 0, percentage: 0 },
    { stars: 0, count: 0, percentage: 0 },
    { stars: 0, count: 0, percentage: 0 },
    { stars: 0, count: 0, percentage: 0 },
  ];

  const filteredReviews =
    filter === "all"
      ? reviews
      : reviews.filter((r) => r.rating === parseInt(filter));

  // Placeholder functionality
  const handleViewAllReviews = () => {
    alert("View all reviews - This would show complete review history.");
  };

  const handleReplyToReview = (customer) => {
    alert(`Reply to review from ${customer}`);
  };

  const handleReportReview = (customer) => {
    alert(`Report review from ${customer}`);
  };

  const getRatingDistribution = (rating) => {
    const found = ratingBreakdown.find((r) => r.stars === rating);
    return found ? found.percentage : 0;
  };

  return (
    <>
      <div className="seller_rating">
        <main className="seller_rating_main">
          {/* Header */}
          <header className="seller_rating_header">
            <h1 className="seller_rating_title">Ratings & Reviews</h1>
            <p className="seller_rating_subtitle">
              See what customers are saying about your products
            </p>
          </header>

          <div className="seller_rating_grid">
            {/* Overall Rating Card */}
            <div className="seller_rating_overall_card">
              <div className="seller_rating_overall_content">
                <div className="seller_rating_average">
                  <div className="seller_rating_average_number">
                    {overallRating.average}
                  </div>
                  <div className="seller_rating_stars">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`seller_star ${i < Math.floor(overallRating.average) ? "seller_star_filled" : "seller_star_empty"}`}
                      />
                    ))}
                  </div>
                  <p className="seller_rating_total">
                    Based on {overallRating.total} reviews
                  </p>
                </div>

                <div className="seller_rating_breakdown">
                  <h3 className="seller_breakdown_title">Rating Breakdown</h3>
                  {ratingBreakdown.map((item) => (
                    <div key={item.stars} className="seller_breakdown_item">
                      <div className="seller_breakdown_label">
                        <span>{item.stars}</span>
                        <Star className="seller_star_small seller_star_filled" />
                      </div>
                      <div className="seller_breakdown_bar">
                        <div
                          className="seller_breakdown_fill"
                          style={{ width: `${item.percentage}%` }}
                        ></div>
                      </div>
                      <span className="seller_breakdown_count">
                        {item.count}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Performance Insight */}
              <div className="seller_performance_insight">
                <div className="seller_insight_header">
                  <TrendingUp className="seller_insight_icon" />
                  <span className="seller_insight_title">
                    Excellent Performance!
                  </span>
                </div>
                <p className="seller_insight_text">
                  You're in the top 10% of sellers. Keep up the great work!
                </p>
                <div className="seller_insight_badges">
                  <div className="seller_badge">
                    <Award className="seller_badge_icon" />
                    <span>Top Rated Seller</span>
                  </div>
                  <div className="seller_badge">
                    <ThumbsUp className="seller_badge_icon" />
                    <span>98% Positive Feedback</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Customer Reviews Section */}
            <div className="seller_reviews_card">
              <div className="seller_reviews_header">
                <div className="seller_reviews_header_left">
                  <h2 className="seller_reviews_title">Customer Reviews</h2>
                  <span className="seller_reviews_count">
                    {reviews.length} reviews
                  </span>
                </div>
                <div className="seller_reviews_filters">
                  <button
                    onClick={() => setFilter("all")}
                    className={`seller_filter_btn ${filter === "all" ? "active" : ""}`}
                  >
                    All
                  </button>
                  <button
                    onClick={() => setFilter("5")}
                    className={`seller_filter_btn ${filter === "5" ? "active" : ""}`}
                  >
                    5 ★
                  </button>
                  <button
                    onClick={() => setFilter("4")}
                    className={`seller_filter_btn ${filter === "4" ? "active" : ""}`}
                  >
                    4 ★
                  </button>
                  <button
                    onClick={() => setFilter("3")}
                    className={`seller_filter_btn ${filter === "3" ? "active" : ""}`}
                  >
                    3 ★
                  </button>
                </div>
              </div>

              <div className="seller_reviews_list">
                {filteredReviews.length === 0 ? (
                  <div className="seller_empty_state">
                    <div className="seller_empty_icon">
                      <Star size={48} />
                    </div>
                    <h3>No Reviews Found</h3>
                    <p>Try adjusting your filter criteria</p>
                  </div>
                ) : (
                  filteredReviews.map((review) => (
                    <div key={review.id} className="seller_review_item">
                      <div className="seller_review_header">
                        <div>
                          <h3 className="seller_review_customer">
                            {review.customer}
                          </h3>
                          <div className="seller_review_meta">
                            <div className="seller_review_stars">
                              {[...Array(5)].map((_, i) => (
                                <Star
                                  key={i}
                                  className={`seller_star_small ${i < review.rating ? "seller_star_filled" : "seller_star_empty"}`}
                                />
                              ))}
                            </div>
                            <span className="seller_review_product">
                              • {review.product}
                            </span>
                          </div>
                        </div>
                        <div className="seller_review_date">
                          <Calendar size={12} />
                          <span>{review.date}</span>
                        </div>
                      </div>
                      <div className="seller_review_comment">
                        <MessageCircle className="seller_review_quote" />
                        <p>{review.comment}</p>
                      </div>
                      <div className="seller_review_actions">
                        <button
                          onClick={() => handleReplyToReview(review.customer)}
                          className="seller_reply_btn"
                        >
                          Reply to Review
                        </button>
                        <button
                          onClick={() => handleReportReview(review.customer)}
                          className="seller_report_btn"
                        >
                          Report
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>

              <div className="seller_reviews_footer">
                <button
                  onClick={handleViewAllReviews}
                  className="seller_view_all_btn"
                >
                  View All Reviews
                </button>
              </div>
            </div>
          </div>

          {/* Quick Stats Footer */}
          <div className="seller_rating_footer">
            <div className="seller_footer_card">
              <div className="seller_footer_stat">
                <span className="seller_footer_label">Total Products Sold</span>
                <span className="seller_footer_value">0</span>
              </div>
              <div className="seller_footer_stat">
                <span className="seller_footer_label">5-Star Reviews</span>
                <span className="seller_footer_value">
                  {ratingBreakdown[0].count}
                </span>
              </div>
              <div className="seller_footer_stat">
                <span className="seller_footer_label">Response Rate</span>
                <span className="seller_footer_value">1%</span>
              </div>
              <div className="seller_footer_stat">
                <span className="seller_footer_label">Avg. Response Time</span>
                <span className="seller_footer_value">0 hrs</span>
              </div>
            </div>
          </div>
        </main>
      </div>
    </>
  );
};

export { SellerRating };
