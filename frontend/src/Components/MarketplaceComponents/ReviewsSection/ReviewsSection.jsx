import React from "react";
import { Star, ThumbsUp, MessageSquare } from "lucide-react";
import { useState } from "react";
import "./ReviewsSection.css";

const ReviewsSection = ({
  reviews,
  averageRating,
  totalReviews,
  ratingDistribution,
}) => {
  const [sortBy, setSortBy] = useState("recent");

  const sortedReviews = [...reviews].sort((a, b) => {
    if (sortBy === "recent")
      return new Date(b.date).getTime() - new Date(a.date).getTime();
    if (sortBy === "highest") return b.rating - a.rating;
    if (sortBy === "lowest") return a.rating - b.rating;
    if (sortBy === "helpful") return b.helpful - a.helpful;
    return 0;
  });
  return (
    <>
      <div className="reviews-section">
        {/* Rating Summary */}
        <div className="rating-summary">
          <div className="rating-summary-grid">
            {/* Overall Rating */}
            <div className="overall-rating">
              <div className="overall-rating-value">
                {averageRating.toFixed(1)}
              </div>
              <div className="overall-rating-stars">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`rating-star ${
                      i < Math.floor(averageRating)
                        ? "rating-star-filled"
                        : "rating-star-empty"
                    }`}
                  />
                ))}
              </div>
              <p className="overall-rating-text">
                Based on {totalReviews} reviews
              </p>
            </div>

            {/* Rating Distribution */}
            <div className="rating-distribution">
              {[5, 4, 3, 2, 1].map((rating) => {
                const count = ratingDistribution[rating];
                const percentage =
                  totalReviews > 0 ? (count / totalReviews) * 100 : 0;

                return (
                  <div key={rating} className="distribution-row">
                    <div className="distribution-label">
                      <span className="distribution-rating">{rating}</span>
                      <Star className="distribution-star" />
                    </div>
                    <div className="distribution-bar-container">
                      <div
                        className="distribution-bar"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                    <span className="distribution-count">{count}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Sort Options */}
        <div className="sort-section">
          <h3 className="sort-title">Customer Reviews</h3>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="sort-select"
          >
            <option value="recent">Most Recent</option>
            <option value="highest">Highest Rating</option>
            <option value="lowest">Lowest Rating</option>
            <option value="helpful">Most Helpful</option>
          </select>
        </div>

        {/* Reviews List */}
        <div className="reviews-list">
          {sortedReviews.map((review) => (
            <div key={review.id} className="review-card">
              <div className="review-content">
                <img
                  src={review.userAvatar}
                  alt={review.userName}
                  className="review-avatar"
                />

                <div className="review-details">
                  <div className="review-header">
                    <div>
                      <div className="review-user">
                        <h4 className="review-user-name">{review.userName}</h4>
                        {review.verified && (
                          <span className="verified-badge">
                            Verified Purchase
                          </span>
                        )}
                      </div>
                      <div className="review-meta">
                        <div className="review-stars">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`review-star ${
                                i < review.rating
                                  ? "review-star-filled"
                                  : "review-star-empty"
                              }`}
                            />
                          ))}
                        </div>
                        <span className="review-date">{review.date}</span>
                      </div>
                    </div>
                  </div>

                  <p className="review-comment">{review.comment}</p>

                  {/* Review Images */}
                  {review.images && review.images.length > 0 && (
                    <div className="review-images">
                      {review.images.map((img, idx) => (
                        <div key={idx} className="review-image-wrapper">
                          <img
                            src={img}
                            alt={`Review image ${idx + 1}`}
                            className="review-image"
                          />
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Helpful Button */}
                  <div className="review-actions">
                    <button className="review-action-btn">
                      <ThumbsUp className="action-icon" />
                      <span>Helpful ({review.helpful})</span>
                    </button>
                    <button className="review-action-btn">
                      <MessageSquare className="action-icon" />
                      <span>Reply</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Load More */}
        {reviews.length < totalReviews && (
          <div className="load-more">
            <button className="load-more-btn">Load More Reviews</button>
          </div>
        )}
      </div>
    </>
  );
};

export { ReviewsSection };
