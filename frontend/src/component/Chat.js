import React, { useState, useEffect, useRef } from "react";

const Chat = ({ contact, goBack }) => {
  const messagesEndRef = useRef(null);
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");

  const currentUser = { id: 99, name: "Rahul" }; // Tumhara account

  // Scroll latest message pe
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Load messages from localStorage
  useEffect(() => {
    if (!contact) return;
    const chatKey = getChatKey(currentUser, contact);
    const oldMessages = JSON.parse(localStorage.getItem(chatKey)) || [];
    setMessages(oldMessages);
  }, [contact]);

  const getChatKey = (user1, user2) => {
    const sorted = [user1.id, user2.id].sort();
    return `chat_${sorted[0]}_${sorted[1]}`;
  };

  const sendMessage = () => {
    if (!text.trim()) return;
    const chatKey = getChatKey(currentUser, contact);
    const newMsg = { senderId: currentUser.id, text, time: new Date().toLocaleTimeString() };
    const updated = [...messages, newMsg];
    setMessages(updated);
    localStorage.setItem(chatKey, JSON.stringify(updated));
    setText("");
  };

  if (!contact) return null;

  return (
    <div className="d-flex flex-column vh-100 bg-light">
      {/* Header */}
      <div className="bg-dark text-white d-flex align-items-center p-3 shadow-sm">
        <button className="btn btn-dark me-3" onClick={goBack}>
          ←
        </button>
        <img
          src={contact.image || contact.avatar || "https://i.pravatar.cc/50"}
          alt={contact.name || contact.fullName}
          className="rounded-circle me-2 border border-2 border-white"
          width="45"
          height="45"
        />
        <div>
          <strong>{contact.name || contact.fullName}</strong>
          <div style={{ fontSize: "0.85rem" }}>{contact.status || "online"}</div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-grow-1 overflow-auto p-3" style={{ backgroundColor: "#f0f2f5" }}>
        {messages.map((msg, index) => (
          <div
            key={index}
            className={`d-flex mb-2 ${
              msg.senderId === currentUser.id ? "justify-content-end" : "justify-content-start"
            }`}
          >
            <div
              className={`p-2 rounded-3 shadow-sm ${
                msg.senderId === currentUser.id ? "bg-warning text-dark" : "bg-white text-dark"
              }`}
              style={{ maxWidth: "70%" }}
            >
              <div>{msg.text}</div>
              <small className="text-end d-block" style={{ fontSize: "10px" }}>
                {msg.time}
              </small>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-2 bg-white d-flex align-items-center border-top shadow-sm">
        <input
          type="text"
          className="form-control rounded-pill me-2"
          placeholder="Type a message..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
        />
        <button className="btn btn-warning rounded-circle" style={{ width: "45px", height: "45px" }} onClick={sendMessage}>
          ➤
        </button>
      </div>
    </div>
  );
};

export default Chat;
