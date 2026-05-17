import React, { useState, useRef, useEffect } from "react";
import { Send } from "lucide-react";
import axios from "axios";

import { toast } from "react-toastify";
import "./Chat.css";
import { backend_Url } from "../../../../../Config";

const Chat = () => {
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);

  const messagesEndRef = useRef(null);
  const pollingRef = useRef(null);

  const getToken = () => localStorage.getItem("token");

  // ✅ STEP 1: Fetch messages
  const fetchMessages = async () => {
    try {
      const token = getToken();
      if (!token) return;

      const res = await axios.get(`${backend_Url}/api/chat`, {
        headers: { "x-auth-token": token },
      });

      if (res.data.success) {
        setMessages(res.data.data || []);
      }
    } catch (error) {
      console.error("Fetch error:", error.response?.status);
    } finally {
      setLoading(false);
    }
  };

  // ✅ Initial fetch
  useEffect(() => {
    fetchMessages();
  }, []);

  // ✅ Poll every 5 seconds for admin replies
  useEffect(() => {
    pollingRef.current = setInterval(fetchMessages, 5000);
    return () => clearInterval(pollingRef.current);
  }, []);

  // ✅ Auto-scroll
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // ✅ Send message
  const handleSendMessage = async () => {
    if (!inputMessage.trim() || sending) return;

    const messageText = inputMessage.trim();
    setInputMessage("");
    setSending(true);

    try {
      const token = getToken();
      if (!token) {
        toast.error("Please login first");
        return;
      }

      const res = await axios.post(
        `${backend_Url}/api/chat`,
        { text: messageText },
        { headers: { "x-auth-token": token } },
      );

      if (res.data.success) {
        // Refresh messages to get the new one
        await fetchMessages();
      }
    } catch (error) {
      console.error("Send error:", error);
      toast.error("Failed to send message");
      setInputMessage(messageText);
    } finally {
      setSending(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  if (loading) {
    return (
      <main className="chat-page">
        <div className="loading-chat">Loading messages...</div>
      </main>
    );
  }

  return (
    <main className="chat-page">
      <section className="chat-wrapper">
        {/* Chat Header */}
        <header className="chat-header">
          <div className="admin-profile">
            <div className="profile-img-wrapper">
              <img
                src="/serviesphoto/male1.jpg"
                alt="Admin"
                className="admin-img"
              />
              <span className="online-dot"></span>
            </div>
            <div>
              <h3>Admin Support</h3>
              <span className="status online">Online</span>
            </div>
          </div>
        </header>

        {/* Messages */}
        <section className="chat-messages">
          {messages.length === 0 ? (
            <div className="no-messages">
              <div className="no-messages-icon">💬</div>
              <p>No messages yet</p>
              <span>Start a conversation with admin</span>
            </div>
          ) : (
            messages.map((msg, index) => (
              <div
                key={msg._id || `msg-${index}`}
                className={`message ${msg.sender === "admin" ? "admin" : "user"}`}
              >
                <div className="message-bubble">
                  <p>{msg.text}</p>
                  <span className="time">{msg.time}</span>
                </div>
              </div>
            ))
          )}
          <div ref={messagesEndRef} />
        </section>

        {/* Input */}
        <footer className="chat-input">
          <div className="input-wrapper">
            <input
              type="text"
              placeholder="Type your message..."
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              disabled={sending}
            />
            <button
              className={`send-btn ${!inputMessage.trim() || sending ? "disabled" : ""}`}
              onClick={handleSendMessage}
              disabled={!inputMessage.trim() || sending}
            >
              <Send size={20} />
              <span>{sending ? "..." : "Send"}</span>
            </button>
          </div>
        </footer>
      </section>
    </main>
  );
};

export { Chat };
