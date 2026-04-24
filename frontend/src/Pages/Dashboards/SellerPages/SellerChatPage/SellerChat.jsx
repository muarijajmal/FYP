import React, { useState } from "react";
import {
  Send,
  Search,
  MoreVertical,
  Paperclip,
  Smile,
  Phone,
  Video,
  Info,
  CheckCheck,
} from "lucide-react";
import "./SellerChat.css";

const SellerChat = () => {
  const [message, setMessage] = useState("");
  const [selectedChat, setSelectedChat] = useState(1);

  const conversations = [
    {
      id: 1,
      name: "Sarah Johnson",
      lastMessage: "Thanks for the update!",
      time: "2m ago",
      unread: 2,
      avatar: "SJ",
      online: true,
    },
    {
      id: 2,
      name: "Mike Chen",
      lastMessage: "When will the order ship?",
      time: "15m ago",
      unread: 0,
      avatar: "MC",
      online: false,
    },
    {
      id: 3,
      name: "Emma Wilson",
      lastMessage: "Perfect! I'll take it.",
      time: "1h ago",
      unread: 1,
      avatar: "EW",
      online: true,
    },
    {
      id: 4,
      name: "David Brown",
      lastMessage: "Can you customize this?",
      time: "2h ago",
      unread: 0,
      avatar: "DB",
      online: false,
    },
  ];

  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: "customer",
      text: "Hi! Is this item still available?",
      time: "10:30 AM",
      delivered: true,
      read: true,
    },
    {
      id: 2,
      sender: "seller",
      text: "Yes, it's available! Would you like to place an order?",
      time: "10:32 AM",
      delivered: true,
      read: true,
    },
    {
      id: 3,
      sender: "customer",
      text: "Great! Can you ship it by Friday?",
      time: "10:35 AM",
      delivered: true,
      read: true,
    },
    {
      id: 4,
      sender: "seller",
      text: "Absolutely! I can have it shipped out tomorrow morning.",
      time: "10:36 AM",
      delivered: true,
      read: true,
    },
    {
      id: 5,
      sender: "customer",
      text: "Thanks for the update!",
      time: "10:38 AM",
      delivered: true,
      read: false,
    },
  ]);

  const [searchQuery, setSearchQuery] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const currentConversation = conversations.find((c) => c.id === selectedChat);

  const filteredConversations = conversations.filter((conv) =>
    conv.name.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const handleSend = () => {
    if (message.trim()) {
      const newMessage = {
        id: messages.length + 1,
        sender: "seller",
        text: message,
        time: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
        delivered: true,
        read: false,
      };
      setMessages([...messages, newMessage]);
      setMessage("");

      // Simulate typing indicator
      setIsTyping(true);
      setTimeout(() => {
        setIsTyping(false);
        // Simulate customer reply
        const replyMessage = {
          id: messages.length + 2,
          sender: "customer",
          text: "Thanks for your quick response!",
          time: new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
          delivered: true,
          read: false,
        };
        setMessages((prev) => [...prev, replyMessage]);
      }, 2000);
    }
  };

  const handleCall = () => {
    alert("Call functionality - This would initiate a call");
  };

  const handleVideoCall = () => {
    alert("Video call functionality - This would initiate a video call");
  };
  return (
    <>
      <div className="seller_chat">
        <main className="seller_chat_main">
          <div className="seller_chat_container">
            {/* Header */}
            <header className="seller_chat_header">
              <h1 className="seller_chat_title">Messages</h1>
              <p className="seller_chat_subtitle">Chat with your customers</p>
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
                        key={conv.id}
                        onClick={() => setSelectedChat(conv.id)}
                        className={`seller_conversation_item ${selectedChat === conv.id ? "active" : ""}`}
                      >
                        <div className="seller_conversation_avatar">
                          {conv.avatar}
                          {conv.online && (
                            <span className="seller_online_dot"></span>
                          )}
                        </div>
                        <div className="seller_conversation_info">
                          <div className="seller_conversation_header">
                            <h3 className="seller_conversation_name">
                              {conv.name}
                            </h3>
                            <span className="seller_conversation_time">
                              {conv.time}
                            </span>
                          </div>
                          <p className="seller_conversation_lastmsg">
                            {conv.lastMessage}
                          </p>
                        </div>
                        {conv.unread > 0 && (
                          <span className="seller_unread_badge">
                            {conv.unread}
                          </span>
                        )}
                      </button>
                    ))
                  )}
                </div>
              </div>

              {/* Chat Area */}
              <div className="seller_chat_area">
                {selectedChat ? (
                  <>
                    {/* Chat Header */}
                    <div className="seller_chat_area_header">
                      <div className="seller_chat_customer_info">
                        <div className="seller_chat_customer_avatar">
                          {currentConversation?.avatar}
                        </div>
                        <div>
                          <h2 className="seller_chat_customer_name">
                            {currentConversation?.name}
                          </h2>
                          <p className="seller_chat_customer_status">
                            <span className="seller_status_dot"></span>
                            {currentConversation?.online ? "Online" : "Offline"}
                          </p>
                        </div>
                      </div>
                      <div className="seller_chat_actions">
                        <button
                          onClick={handleCall}
                          className="seller_chat_action_btn"
                          title="Call"
                        >
                          <Phone size={18} />
                        </button>
                        <button
                          onClick={handleVideoCall}
                          className="seller_chat_action_btn"
                          title="Video Call"
                        >
                          <Video size={18} />
                        </button>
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
                      {messages.map((msg) => (
                        <div
                          key={msg.id}
                          className={`seller_message ${msg.sender === "seller" ? "seller_message_outgoing" : "seller_message_incoming"}`}
                        >
                          <div className="seller_message_bubble">
                            <p>{msg.text}</p>
                            <div className="seller_message_footer">
                              <span className="seller_message_time">
                                {msg.time}
                              </span>
                              {msg.sender === "seller" && (
                                <CheckCheck className="seller_message_check" />
                              )}
                            </div>
                          </div>
                        </div>
                      ))}

                      {/* Typing Indicator */}
                      {isTyping && (
                        <div className="seller_typing_indicator">
                          <div className="seller_typing_bubble">
                            <span></span>
                            <span></span>
                            <span></span>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Message Input */}
                    <div className="seller_chat_input_wrapper">
                      <div className="seller_chat_input_actions">
                        <button
                          className="seller_input_action_btn"
                          title="Attach file"
                        >
                          <Paperclip size={20} />
                        </button>
                        <button
                          className="seller_input_action_btn"
                          title="Add emoji"
                        >
                          <Smile size={20} />
                        </button>
                      </div>
                      <input
                        type="text"
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        onKeyPress={(e) => e.key === "Enter" && handleSend()}
                        placeholder="Type your message..."
                        className="seller_chat_input"
                      />
                      <button
                        onClick={handleSend}
                        disabled={!message.trim()}
                        className="seller_send_btn"
                      >
                        <Send size={20} />
                        Send
                      </button>
                    </div>
                  </>
                ) : (
                  <div className="seller_no_chat_selected">
                    <div className="seller_no_chat_icon">💬</div>
                    <h3>Select a conversation</h3>
                    <p>Choose a customer to start chatting</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </main>
      </div>
    </>
  );
};

export { SellerChat };
