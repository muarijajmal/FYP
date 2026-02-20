import React from "react";
import "./Chat.css";

const Chat = () => {
  return (
    <>
      <main className="chat-page">
        <section className="chat-wrapper">
          {/* Chat Header */}
          <header className="chat-header">
            <div className="admin-profile">
              <img
                src="https://via.placeholder.com/50"
                alt="Admin"
                className="admin-img"
              />
              <div>
                <h3>Admin Support</h3>
                <span className="status online">Online</span>
              </div>
            </div>
          </header>

          {/* Messages Area */}
          <section className="chat-messages">
            {/* Admin Message */}
            <div className="message admin">
              <p>Hello Ahmed, please update your availability status.</p>
              <span className="time">09:30 AM</span>
            </div>

            {/* Employee Message */}
            <div className="message employee">
              <p>Yes sir, I have updated it.</p>
              <span className="time">09:32 AM</span>
            </div>
          </section>

          {/* Message Input */}
          <footer className="chat-input">
            <input type="text" placeholder="Type your message to admin..." />
            <button className="send-btn">Send</button>
          </footer>
        </section>
      </main>
    </>
  );
};

export { Chat };
