import React, { useEffect, useState } from "react";
import "./BlogComments.css";

const BlogComments = ({ blogId }) => {
  const [name, setName] = useState("");
  const [comment, setComment] = useState("");
  const [comments, setComments] = useState([]);

  const [replyText, setReplyText] = useState({});
  const [activeReply, setActiveReply] = useState(null);

  // Load comments from localStorage
  // useEffect(() => {
  //   const stored = localStorage.getItem("blogComments");

  //   if (stored) {
  //     const parsed = JSON.parse(stored);

  //     const blogComments = parsed.filter((item) => item.blogId === blogId);

  //     setComments(blogComments);
  //   }
  // }, [blogId]);

  // Save comments to localStorage
  // useEffect(() => {
  //   const stored = JSON.parse(localStorage.getItem("blogComments")) || [];

  //   const otherBlogs = stored.filter((item) => item.blogId !== blogId);

  //   const updated = [...otherBlogs, ...comments];

  //   localStorage.setItem("blogComments", JSON.stringify(updated));
  // }, [comments, blogId]);

  // Add Comment
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !comment) return;

    const newComment = {
      id: Date.now(),
      blogId,
      name,
      comment,
      likes: 0,
      time: new Date(),
      replies: [],
    };

    setComments([newComment, ...comments]);

    setName("");
    setComment("");
  };

  // Like Comment
  const handleLike = (id) => {
    const updated = comments.map((item) => {
      if (item.id === id) {
        return { ...item, likes: item.likes + 1 };
      }
      return item;
    });

    setComments(updated);
  };

  // Add Reply
  const handleReply = (id) => {
    if (!replyText[id]) return;

    const updated = comments.map((item) => {
      if (item.id === id) {
        const newReply = {
          id: Date.now(),
          text: replyText[id],
        };

        return {
          ...item,
          replies: [...item.replies, newReply],
        };
      }

      return item;
    });

    setComments(updated);

    setReplyText({ ...replyText, [id]: "" });
    setActiveReply(null);
  };

  // Time Ago Function
  const timeAgo = (date) => {
    const seconds = Math.floor((new Date() - new Date(date)) / 1000);

    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);

    if (minutes < 1) return "Just now";
    if (minutes < 60) return `${minutes} minutes ago`;
    if (hours < 24) return `${hours} hours ago`;

    return `${Math.floor(hours / 24)} days ago`;
  };

  return (
    <>
      <section className="comments-section">
        <h2>Comments</h2>

        {/* COMMENT FORM */}

        <form className="comment-form" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Your Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <textarea
            placeholder="Write your comment..."
            value={comment}
            onChange={(e) => setComment(e.target.value)}
          />

          <button type="submit">Post Comment</button>
        </form>

        {/* COMMENTS LIST */}

        <div className="comments-list">
          {comments.length === 0 && <p>No comments yet.</p>}

          {comments.map((item) => (
            <div key={item.id} className="comment-card">
              <div className="comment-header">
                <strong>{item.name}</strong>

                <span className="comment-time">{timeAgo(item.time)}</span>
              </div>

              <p>{item.comment}</p>

              <div className="comment-actions">
                <button onClick={() => handleLike(item.id)}>
                  👍 {item.likes}
                </button>

                <button onClick={() => setActiveReply(item.id)}>Reply</button>
              </div>

              {/* REPLY BOX */}

              {activeReply === item.id && (
                <div className="reply-box">
                  <input
                    type="text"
                    placeholder="Write reply..."
                    value={replyText[item.id] || ""}
                    onChange={(e) =>
                      setReplyText({
                        ...replyText,
                        [item.id]: e.target.value,
                      })
                    }
                  />

                  <button onClick={() => handleReply(item.id)}>Reply</button>
                </div>
              )}

              {/* REPLIES */}

              {item.replies.length > 0 && (
                <div className="replies">
                  {item.replies.map((reply) => (
                    <div key={reply.id} className="reply">
                      {reply.text}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
    </>
  );
};

export { BlogComments };
