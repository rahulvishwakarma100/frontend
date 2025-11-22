import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import Footer from "./Footer";
import Navbar from "./Navbar";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";

const LikedProfiles = () => {
  const navigate = useNavigate();
  const [likedProfiles, setLikedProfiles] = useState([]);
  const [activeChat, setActiveChat] = useState(null);
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const [fullscreenImage, setFullscreenImage] = useState(null);

  const messagesEndRef = useRef(null);

  const loggedUser =
    JSON.parse(localStorage.getItem("loggedInUser")) ||
    JSON.parse(localStorage.getItem("user")) ||
    null;

  const [currentUser, setCurrentUser] = useState({
    id: loggedUser ? loggedUser.id : 999,
    name: loggedUser ? loggedUser.full_name || loggedUser.name : "Guest",
    canChat: loggedUser ? loggedUser.canChat : false,
    canCall: loggedUser ? loggedUser.canCall : false,
  });

  const defaultAvatar =
    "https://cdn-icons-png.flaticon.com/512/149/149071.png";

  // FETCH LIKED PROFILES
  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("likedProfiles")) || [];
    setLikedProfiles(stored);
  }, []);

  // REFRESH PERMISSIONS EVERY 10s
  useEffect(() => {
    if (!loggedUser?.id) return;

    const fetchPermissions = () => {
      fetch(`http://localhost:5000/api/check-permission/${loggedUser.id}`)
        .then((res) => res.json())
        .then((data) => {
          if (data.success && data.user) {
            setCurrentUser((prev) => ({
              ...prev,
              canChat: data.user.can_chat === 1 || data.user.canChat,
              canCall: data.user.can_call === 1 || data.user.canCall,
            }));
          }
        })
        .catch((err) => console.error(err));
    };

    fetchPermissions();
    const interval = setInterval(fetchPermissions, 10000);
    return () => clearInterval(interval);
  }, [loggedUser]);

  // SCROLL MESSAGE
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const getChatKey = (u1, u2) => {
    const sorted = [u1.id, u2.id].sort();
    return `chat_${sorted[0]}_${sorted[1]}`;
  };

  const openChat = (profile) => {
    if (!currentUser.canChat) {
      alert("🚫 Chat Membership Required!");
      navigate("/membership");
      return;
    }

    setActiveChat(profile);
    const key = getChatKey(currentUser, profile);
    const oldMsg = JSON.parse(localStorage.getItem(key)) || [];
    setMessages(oldMsg);
  };

  const sendMessage = () => {
    if (!text.trim()) return;
    const key = getChatKey(currentUser, activeChat);

    const newMsg = {
      senderId: currentUser.id,
      text,
      time: new Date().toLocaleTimeString(),
    };

    const updated = [...messages, newMsg];
    setMessages(updated);
    localStorage.setItem(key, JSON.stringify(updated));
    setText("");
  };

  const callUser = (profile) => {
    if (!currentUser.canCall) {
      alert("🚫 Calling Membership Required!");
      navigate("/membership");
      return;
    }
    alert(`📞 Calling ${profile.fullName}...`);
  };

  const removeLike = (profileId) => {
    const updated = likedProfiles.filter((p) => p.id !== profileId);
    setLikedProfiles(updated);
    localStorage.setItem("likedProfiles", JSON.stringify(updated));
  };

  // ******** CHAT UI ********
  if (activeChat)
    return (
      <div className="d-flex flex-column vh-100 bg-light">
        <div className="bg-dark text-white d-flex align-items-center p-3 shadow-sm">
          <button
            className="btn btn-dark me-3"
            onClick={() => setActiveChat(null)}
          >
            <i className="bi bi-arrow-left"></i>
          </button>

          <img
            src={activeChat.avatar || defaultAvatar}
            alt={activeChat.fullName}
            className="rounded-circle me-2 border border-2 border-white"
            width="45"
            height="45"
          />

          <div>
            <strong>{activeChat.fullName}</strong>
            <div className="text-success" style={{ fontSize: "0.85rem" }}>
              🟢 Active Now
            </div>
          </div>
        </div>

        <div
          className="flex-grow-1 overflow-auto p-3"
          style={{ backgroundColor: "#f0f2f5" }}
        >
          {messages.map((msg, i) => (
            <div
              key={i}
              className={`d-flex mb-2 ${
                msg.senderId === currentUser.id
                  ? "justify-content-end"
                  : "justify-content-start"
              }`}
            >
              <div
                className={`p-2 rounded-3 shadow-sm ${
                  msg.senderId === currentUser.id
                    ? "bg-warning text-dark"
                    : "bg-white text-dark"
                }`}
                style={{ maxWidth: "70%" }}
              >
                <div>{msg.text}</div>
                <small className="d-block text-end" style={{ fontSize: "10px" }}>
                  {msg.time}
                </small>
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        <div className="p-2 bg-white d-flex align-items-center border-top shadow-sm">
          <input
            type="text"
            className="form-control rounded-pill me-2"
            placeholder="Type a message..."
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          />
          <button
            className="btn btn-warning rounded-circle"
            style={{ width: "45px", height: "45px" }}
            onClick={sendMessage}
          >
            <i className="bi bi-send-fill"></i>
          </button>
        </div>
      </div>
    );

  // ******** MAIN PROFILE LIST ********
  return (
    <>
      <Navbar />

      <div
        className="profile bg-dark"
        style={{
          width: "100%",
          minHeight: "100vh",
        }}
      >
        <div className="container py-4">
          <h5 className="fw-bold mb-3 text-white">❤️ Liked Profiles</h5>

          {likedProfiles.length === 0 && (
            <p className="text-center text-white">No liked profiles yet!</p>
          )}

       <div className="row g-3">
  {likedProfiles.map((chat) => (
    <div className="col-12 col-sm-6 col-md-4 col-lg-3" key={chat.id}>
      
      <div className="card-box">

        {/* Header */}
        <div className="d-flex align-items-center justify-content-between mb-2">
          
          {/* Profile image + name */}
          <div className="d-flex align-items-center">
            <img
              src={chat.avatar || defaultAvatar}
              alt={chat.fullName}
              className="rounded-circle me-3 border border-2 border-white"
              width="50"
              height="50"
              style={{ cursor: "pointer" }}
              onClick={() => setFullscreenImage(chat.avatar)}
            />
            <div>
              <strong>{chat.fullName}</strong>
              <p className="mb-0">
                {chat.state}, {chat.city}
              </p>
            </div>
          </div>

          {/* Like + Share */}
          <div className="d-flex align-items-center gap-2">
            <button
              className={`btn btn-sm like-btn ${chat.isLiked ? "liked" : ""}`}
              onClick={() => removeLike(chat.id)}
            >
              <i className={chat.isLiked ? "bi bi-heart-fill" : "bi bi-heart"}></i>
            </button>

            <button className="btn btn-sm btn-outline-light rounded-circle">
              <i className="bi bi-share-fill"></i>
            </button>
          </div>

        </div>

        {/* Bottom Buttons */}
        <div className="d-flex gap-2 mt-2">
          <button
            className="btn btn-sm btn-warning flex-grow-1"
            onClick={() => callUser(chat)}
          >
            📞 Call
          </button>

          <button
            className="btn btn-sm btn-warning flex-grow-1"
            onClick={() => openChat(chat)}
          >
            💬 Message
          </button>

          <button
            className="btn btn-outline-light btn-sm flex-grow-1"
            onClick={() => navigate(`/moredetail/${chat.id}`)}
          >
            🔗 More...
          </button>
        </div>

      </div>
    </div>
  ))}
</div>

<style>
{`
.card-box {
  background: linear-gradient(315deg, rgb(112, 29, 29), rgba(162, 48, 7, 0.73));
  color: white;
  border-radius: 18px;
  padding: 16px;
  box-shadow: rgba(0,0,0,0.25) 0px 8px 24px;
}

/* Like Button */
.like-btn {
  width: 42px;
  height: 42px;
  border-radius: 50%;
  border: none;
  background: none;
  color: #ff3b5c;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  position: relative;
  transition: transform 0.2s ease;
}

.like-btn i {
  font-size: 26px;
  transition: transform 0.3s ease, color 0.3s ease;
}

.like-btn:hover {
  transform: scale(1.1);
}

.like-btn.liked i {
  color: #ff3b5c;
  animation: heartPop 0.4s ease;
}

.like-btn.liked::after {
  content: "";
  position: absolute;
  width: 38px;
  height: 38px;
  top: 2px;
  left: 2px;
  border-radius: 50%;
  background: rgba(255, 59, 92, 0.4);
  z-index: -1;
  animation: heartPulse 0.6s ease-out forwards;
}

@keyframes heartPop {
  0% { transform: scale(0.8); }
  50% { transform: scale(1.4); }
  100% { transform: scale(1); }
}

@keyframes heartPulse {
  0% {
    transform: scale(1);
    opacity: 0.8;
  }
  100% {
    transform: scale(2);
    opacity: 0;
  }
}
`}
</style>

          {/* Fullscreen DP */}
          {fullscreenImage && (
            <div
              className="position-fixed top-0 start-0 w-100 h-100 bg-dark bg-opacity-75 d-flex justify-content-center align-items-center"
              style={{ zIndex: 3000 }}
              onClick={() => setFullscreenImage(null)}
            >
              <img
                src={fullscreenImage}
                alt="Profile"
                className="rounded shadow-lg"
                style={{
                  maxWidth: "90%",
                  maxHeight: "90%",
                  border: "3px solid white",
                }}
              />
            </div>
          )}
        </div>
      </div>

      <Footer />
      
    </>
  );
};

export default LikedProfiles;
