import React, { useState, useEffect, useRef } from "react";
import {
  Send,
  Search,
  MoreVertical,
  Paperclip,
  Smile,
  Phone,
  Video,
  CheckCheck,
  ChevronLeft,
} from "lucide-react";
import axios from "axios";

import { toast } from "react-toastify";
import "./AdminChat.css";
import { backend_Url } from "../../../../../Config";

const AdminChat = () => {
  // ✅ Real data states
  const [conversations, setConversations] = useState([]);
  const [messages, setMessages] = useState([]);
  const [message, setMessage] = useState("");
  const [selectedChat, setSelectedChat] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);

  const messagesEndRef = useRef(null);
  const pollingRef = useRef(null);

  const getToken = () => localStorage.getItem("token");

  // ✅ STEP 1: Fetch all conversations (Admin)
  const fetchConversations = async () => {
    try {
      const token = getToken();
      if (!token) return;

      const res = await axios.get(`${backend_Url}/api/chat/admin/all`, {
        headers: { "x-auth-token": token },
      });

      if (res.data.success) {
        setConversations(res.data.data);
      }
    } catch (error) {
      console.error("Fetch conversations error:", error);
      if (error.response?.status === 403) {
        toast.error("Admin access required");
      }
    } finally {
      setLoading(false);
    }
  };

  // ✅ STEP 2: Fetch messages for selected chat
  const fetchMessages = async (chatId) => {
    if (!chatId) return;

    try {
      const token = getToken();
      // Admin specific messages fetch
      const res = await axios.get(`${backend_Url}/api/chat/admin/all`, {
        headers: { "x-auth-token": token },
      });

      if (res.data.success) {
        const chat = res.data.data.find((c) => c._id === chatId);
        if (chat) {
          setMessages(chat.messages || []);
        }
      }
    } catch (error) {
      console.error("Fetch messages error:", error);
    }
  };

  // Initial load
  useEffect(() => {
    fetchConversations();
  }, []);

  // ✅ Poll every 5 seconds
  // useEffect(() => {
  //   pollingRef.current = setInterval(() => {
  //     fetchConversations();
  //     if (selectedChat) {
  //       fetchMessages(selectedChat);
  //     }
  //   }, 5000);
  //   return () => clearInterval(pollingRef.current);
  // }, [selectedChat]);

  // Auto-scroll
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // ✅ Handle chat selection
  const handleSelectChat = (chatId) => {
    setSelectedChat(chatId);
    fetchMessages(chatId);
  };

  // ✅ Send admin reply
  const handleSend = async () => {
    if (!message.trim() || !selectedChat || sending) return;

    const messageText = message.trim();
    setMessage("");
    setSending(true);

    try {
      const token = getToken();
      const res = await axios.post(
        `${backend_Url}/api/chat/admin/${selectedChat}/reply`,
        { text: messageText },
        { headers: { "x-auth-token": token } },
      );

      if (res.data.success) {
        // Add new message to state
        setMessages((prev) => [...prev, res.data.data]);
        // Refresh conversations list
        fetchConversations();
      }
    } catch (error) {
      console.error("Send reply error:", error);
      toast.error("Failed to send message");
      setMessage(messageText);
    } finally {
      setSending(false);
    }
  };

  // Enter key
  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  // ✅ Filter conversations
  const filteredConversations = conversations.filter(
    (conv) =>
      conv.userName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      conv.userRole?.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  // ✅ Current conversation
  const currentConversation = conversations.find((c) => c._id === selectedChat);

  if (loading) {
    return (
      <div className="seller_chat">
        <main className="seller_chat_main">
          <div className="loading-state">Loading conversations...</div>
        </main>
      </div>
    );
  }

  return (
    <div className="seller_chat">
      <main className="seller_chat_main">
        <div className="seller_chat_container">
          {/* Header */}
          <header className="seller_chat_header">
            <h1 className="seller_chat_title">Messages</h1>
            <p className="seller_chat_subtitle">
              Chat with users ({conversations.length} conversations)
            </p>
          </header>

          <div className="seller_chat_content">
            {/* Conversations List */}
            <div className="seller_conversations_list">
              <div className="seller_search_wrapper">
                <Search className="seller_search_icon" />
                <input
                  type="text"
                  placeholder="Search conversations..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="seller_search_input"
                />
              </div>

              <div className="seller_conversations_scroll">
                {filteredConversations.length === 0 ? (
                  <div className="seller_empty_conversations">
                    <p>No conversations found</p>
                  </div>
                ) : (
                  filteredConversations.map((conv) => (
                    <button
                      key={conv._id}
                      onClick={() => handleSelectChat(conv._id)}
                      className={`seller_conversation_item ${selectedChat === conv._id ? "active" : ""}`}
                    >
                      <div className="seller_conversation_avatar">
                        {conv.userName?.charAt(0) || "U"}
                        <span
                          className={`seller_online_dot ${conv.isActive ? "online" : ""}`}
                        ></span>
                      </div>
                      <div className="seller_conversation_info">
                        <div className="seller_conversation_header">
                          <h3 className="seller_conversation_name">
                            {conv.userName || "Unknown User"}
                            <span className="role-badge">{conv.userRole}</span>
                          </h3>
                          <span className="seller_conversation_time">
                            {conv.lastMessage
                              ? new Date(conv.lastMessage).toLocaleDateString()
                              : "New"}
                          </span>
                        </div>
                        <p className="seller_conversation_lastmsg">
                          {conv.messages?.length > 0
                            ? conv.messages[
                                conv.messages.length - 1
                              ].text.substring(0, 40) + "..."
                            : "No messages"}
                        </p>
                      </div>
                      {conv.messages?.some((m) => m.sender === "user") && (
                        <span className="seller_unread_badge">
                          {
                            conv.messages.filter((m) => m.sender === "user")
                              .length
                          }
                        </span>
                      )}
                    </button>
                  ))
                )}
              </div>
            </div>

            {/* Chat Area */}
            <div className="seller_chat_area">
              {selectedChat && currentConversation ? (
                <>
                  {/* Chat Header */}
                  <div className="seller_chat_area_header">
                    <div className="seller_chat_customer_info">
                      <div className="seller_chat_customer_avatar">
                        {currentConversation.userName?.charAt(0) || "U"}
                      </div>
                      <div>
                        <h2 className="seller_chat_customer_name">
                          {currentConversation.userName || "Unknown"}
                        </h2>
                        <p className="seller_chat_customer_status">
                          <span className="seller_status_dot"></span>
                          {currentConversation.userRole} •
                          {currentConversation.isActive
                            ? " Active"
                            : " Inactive"}
                        </p>
                      </div>
                    </div>
                    <div className="seller_chat_actions">
                      <button
                        className="seller_chat_action_btn"
                        title="More Options"
                      >
                        <MoreVertical size={18} />
                      </button>
                    </div>
                  </div>

                  {/* Messages */}
                  <div className="seller_chat_messages">
                    {messages.length === 0 ? (
                      <div className="no-messages-yet">
                        <p>No messages yet. Start the conversation!</p>
                      </div>
                    ) : (
                      messages.map((msg, index) => (
                        <div
                          key={msg._id || `msg-${index}`}
                          className={`seller_message ${msg.sender === "admin" ? "seller_message_outgoing" : "seller_message_incoming"}`}
                        >
                          <div className="seller_message_bubble">
                            <p>{msg.text}</p>
                            <div className="seller_message_footer">
                              <span className="seller_message_time">
                                {msg.time}
                              </span>
                              {msg.sender === "admin" && (
                                <CheckCheck className="seller_message_check" />
                              )}
                            </div>
                          </div>
                        </div>
                      ))
                    )}
                    <div ref={messagesEndRef} />
                  </div>

                  {/* Message Input */}
                  <div className="seller_chat_input_wrapper">
                    <input
                      type="text"
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      onKeyPress={handleKeyPress}
                      placeholder="Type your reply..."
                      className="seller_chat_input"
                      disabled={sending}
                    />
                    <button
                      onClick={handleSend}
                      disabled={!message.trim() || sending}
                      className="seller_send_btn"
                    >
                      <Send size={20} />
                      {sending ? "..." : "Send"}
                    </button>
                  </div>
                </>
              ) : (
                <div className="seller_no_chat_selected">
                  <div className="seller_no_chat_icon">💬</div>
                  <h3>Select a conversation</h3>
                  <p>Choose a user to view and reply to their messages</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export { AdminChat };
