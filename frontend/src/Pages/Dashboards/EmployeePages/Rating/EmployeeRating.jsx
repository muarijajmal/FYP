import React, { useState, useEffect } from "react";
import { Star, TrendingUp, Award, ThumbsUp, MessageCircle } from "lucide-react";
import axios from "axios";
import { backend_Url } from "../../../../../Config";
import "./EmployeeRating.css";

const EmployeeRating = () => {
  // ✅ STEP 1: Real data ke liye state (NOT hardcoded)
  const [ratingData, setRatingData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const getToken = () => localStorage.getItem("token");

  // ✅ STEP 2: Data fetch on mount
  useEffect(() => {
    fetchRatingData();
  }, []);

  const fetchRatingData = async () => {
    setLoading(true);
    try {
      const token = getToken();
      if (!token) {
        setError("Please login first");
        setLoading(false);
        return;
      }

      const res = await axios.get(`${backend_Url}/api/employee/rating`, {
        headers: { "x-auth-token": token },
      });

      if (res.data.success) {
        setRatingData(res.data.data);
      }
    } catch (error) {
      console.error("Rating fetch error:", error);
      if (error.response?.status === 404) {
        setError("Profile not found");
      } else {
        setError("Failed to load rating data");
      }
    } finally {
      setLoading(false);
    }
  };

  // ===== LOADING STATE =====
  // if (loading) {
  //   return (
  //     <div className="employee_rating">
  //       <main className="employee_rating_main">
  //         <div className="loading-container">
  //           <h2>Loading ratings...</h2>
  //         </div>
  //       </main>
  //     </div>
  //   );
  // }

  // ===== ERROR STATE =====
  // if (error) {
  //   return (
  //     <div className="employee_rating">
  //       <main className="employee_rating_main">
  //         <div className="error-container">
  //           <h2>⚠️ {error}</h2>
  //           <button onClick={fetchRatingData} className="retry-btn">Retry</button>
  //         </div>
  //       </main>
  //     </div>
  //   );
  // }

  // ===== DESTRUCTURE REAL DATA =====
  const { average = 0, total = 0, breakdown = [], reviews = [] } = ratingData || {};

  // ✅ STEP 3: Star rating component
  const renderStars = (rating) => {
    return [...Array(5)].map((_, i) => (
      <Star
        key={i}
        className={`employee_star ${i < Math.floor(rating) ? "employee_star_filled" : "employee_star_empty"}`}
      />
    ));
  };

  return (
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
                  {average.toFixed(1)}
                </div>
                <div className="employee_rating_stars">
                  {renderStars(average)}
                </div>
                <p className="employee_rating_total">
                  Based on {total} reviews
                </p>
              </div>

              {/* Rating Breakdown */}
              <div className="employee_rating_breakdown">
                <h3 className="employee_rating_breakdown_title">Rating Breakdown</h3>
                <div className="employee_rating_bars">
                  {breakdown.map((item) => (
                    <div key={item.stars} className="employee_rating_bar_item">
                      <div className="employee_rating_bar_label">
                        <span className="employee_rating_bar_stars">{item.stars}</span>
                        <Star className="employee_star_small employee_star_filled" />
                      </div>
                      <div className="employee_rating_bar_track">
                        <div
                          className="employee_rating_bar_fill"
                          style={{ width: `${item.percentage}%` }}
                        />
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
                    {average >= 4.5 ? "Excellent Performance!" : 
                     average >= 4.0 ? "Great Job!" : "Keep Improving!"}
                  </span>
                </div>
                <p className="employee_rating_insight_text">
                  {average >= 4.5 
                    ? "You're in the top 10% of service providers. Keep up the great work!"
                    : "You're doing well. A few more 5-star reviews will boost your rating!"}
                </p>
                <div className="employee_rating_badges">
                  <div className="employee_badge">
                    <Award className="employee_badge_icon" />
                    <span>Top Rated</span>
                  </div>
                  <div className="employee_badge">
                    <ThumbsUp className="employee_badge_icon" />
                    <span>{total} Reviews</span>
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
                <span className="employee_review_count">{reviews.length} reviews</span>
              </div>
            </div>

            <div className="employee_reviews_list">
              {reviews.length === 0 ? (
                <div className="no-reviews">
                  <MessageCircle size={24} />
                  <h3>No reviews yet</h3>
                  <p>Complete jobs to start receiving reviews from customers</p>
                </div>
              ) : (
                reviews.map((review) => (
                  <article key={review._id} className="employee_review_item">
                    <div className="employee_review_header">
                      <div className="employee_review_user">
                        <div className="employee_review_avatar">
                          <span>{review.customer?.charAt(0) || "?"}</span>
                        </div>
                        <div>
                          <h3 className="employee_review_customer">{review.customer}</h3>
                          <div className="employee_review_meta">
                            <div className="employee_review_stars">
                              {renderStars(review.rating)}
                            </div>
                            <span className="employee_review_service">• {review.service}</span>
                          </div>
                        </div>
                      </div>
                      <time className="employee_review_date">{review.date}</time>
                    </div>
                    <div className="employee_review_content">
                      <MessageCircle className="employee_review_quote_icon" />
                      <p className="employee_review_comment">{review.comment}</p>
                    </div>
                  </article>
                ))
              )}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export { EmployeeRating };