// Chat.jsx
import React, { useState, useRef, useEffect } from "react";
import { Send, User, Shield, Smile, Paperclip, MoreVertical } from "lucide-react";
import "./Chat.css";

const Chat = () => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hello Ahmed, please update your availability status.",
      sender: "admin",
      time: "09:30 AM",
      timestamp: new Date().setHours(9, 30),
    },
    {
      id: 2,
      text: "Yes sir, I have updated it.",
      sender: "employee",
      time: "09:32 AM",
      timestamp: new Date().setHours(9, 32),
    },
  ]);

  const [inputMessage, setInputMessage] = useState("");
  const [isAdminTyping, setIsAdminTyping] = useState(false);
  const [adminResponses] = useState([
    "Great! Thank you for updating.",
    "I'll assign you a new task shortly.",
    "Please check your schedule for tomorrow.",
    "Your performance this month is excellent!",
    "Don't forget to mark your attendance.",
    "Let me know if you need any help.",
    "I've reviewed your completed jobs. Well done!",
    "Please submit your weekly report by Friday.",
  ]);

  const messagesEndRef = useRef(null);
  const [responseIndex, setResponseIndex] = useState(0);

  // Auto-scroll to bottom when new message arrives
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Format time
  const getFormattedTime = () => {
    const now = new Date();
    let hours = now.getHours();
    const minutes = now.getMinutes();
    const ampm = hours >= 12 ? "PM" : "AM";
    hours = hours % 12;
    hours = hours ? hours : 12;
    const minutesStr = minutes < 10 ? "0" + minutes : minutes;
    return `${hours}:${minutesStr} ${ampm}`;
  };

  // Simulate admin response
  const simulateAdminResponse = (employeeMessage) => {
    setIsAdminTyping(true);

    // Random delay between 1-3 seconds to simulate typing
    const typingDelay = Math.random() * 2000 + 1000;

    setTimeout(() => {
      // Generate admin response based on employee message or use predefined responses
      let adminReply = "";

      if (employeeMessage.toLowerCase().includes("hello") || employeeMessage.toLowerCase().includes("hi")) {
        adminReply = "Hello! How can I help you today?";
      } else if (employeeMessage.toLowerCase().includes("thank")) {
        adminReply = "You're welcome! Keep up the good work.";
      } else if (employeeMessage.toLowerCase().includes("problem") || employeeMessage.toLowerCase().includes("issue")) {
        adminReply = "I understand. Let me look into this for you.";
      } else if (employeeMessage.toLowerCase().includes("schedule")) {
        adminReply = "You can view your complete schedule in the dashboard.";
      } else if (employeeMessage.toLowerCase().includes("payment") || employeeMessage.toLowerCase().includes("salary")) {
        adminReply = "Your payment details are available in the earnings section.";
      } else {
        // Use predefined responses cyclically
        adminReply = adminResponses[responseIndex % adminResponses.length];
        setResponseIndex(prev => prev + 1);
      }

      const newAdminMessage = {
        id: Date.now() + 1,
        text: adminReply,
        sender: "admin",
        time: getFormattedTime(),
        timestamp: new Date().getTime(),
      };

      setMessages((prev) => [...prev, newAdminMessage]);
      setIsAdminTyping(false);
    }, typingDelay);
  };

  // Handle sending message
  const handleSendMessage = () => {
    if (!inputMessage.trim()) return;

    // Create new employee message
    const newEmployeeMessage = {
      id: Date.now(),
      text: inputMessage.trim(),
      sender: "employee",
      time: getFormattedTime(),
      timestamp: new Date().getTime(),
    };

    // Add employee message
    setMessages((prev) => [...prev, newEmployeeMessage]);
    setInputMessage("");

    // Simulate admin response
    simulateAdminResponse(inputMessage.trim());
  };

  // Handle Enter key press
  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  // Clear chat history (functionality)
  const handleClearChat = () => {
    if (window.confirm("Are you sure you want to clear chat history?")) {
      setMessages([]);
    }
  };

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
          <div className="header-actions">
            <button className="header-btn" onClick={handleClearChat} title="Clear chat">
              <MoreVertical size={20} />
            </button>
          </div>
        </header>

        {/* Messages Area */}
        <section className="chat-messages">
          {messages.length === 0 ? (
            <div className="no-messages">
              <div className="no-messages-icon">💬</div>
              <p>No messages yet</p>
              <span>Start a conversation with admin</span>
            </div>
          ) : (
            <>
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`message ${message.sender}`}
                >
                  <div className="message-bubble">
                    <p>{message.text}</p>
                    <span className="time">{message.time}</span>
                  </div>
                </div>
              ))}
              
              {/* Typing Indicator */}
              {isAdminTyping && (
                <div className="message admin typing">
                  <div className="message-bubble">
                    <div className="typing-indicator">
                      <span></span>
                      <span></span>
                      <span></span>
                    </div>
                  </div>
                </div>
              )}
              
              <div ref={messagesEndRef} />
            </>
          )}
        </section>

        {/* Message Input */}
        <footer className="chat-input">
          <div className="input-wrapper">
            {/* <button className="attach-btn" title="Attach file">
              <Paperclip size={20} />
            </button> */}
            <input
              type="text"
              placeholder="Type your message to admin..."
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              disabled={isAdminTyping}
            />
            {/* <button className="emoji-btn" title="Add emoji">
              <Smile size={20} />
            </button> */}
            <button 
              className={`send-btn ${!inputMessage.trim() || isAdminTyping ? "disabled" : ""}`}
              onClick={handleSendMessage}
              disabled={!inputMessage.trim() || isAdminTyping}
            >
              <Send size={20} />
              <span>Send</span>
            </button>
          </div>
        </footer>
      </section>
    </main>
  );
};

export { Chat };