import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import Footer from "./Footer";
import Navbar from "./Navbar";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";

const Moreprofile = () => {
  const [activeChat, setActiveChat] = useState(null);
  const [chats, setChats] = useState([]);
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const [query, setQuery] = useState("");
  const [genderFilter, setGenderFilter] = useState("");
  const [likedProfiles, setLikedProfiles] = useState(
    JSON.parse(localStorage.getItem("likedProfiles")) || []
  );
  const [fullscreenImage, setFullscreenImage] = useState(null);
  const [shareProfile, setShareProfile] = useState(null); // ✅ Share modal ke liye

  const navigate = useNavigate();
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

  const checkLogin = () => {
  if (!loggedUser || !loggedUser.id) {
    alert("Please login first!");
    navigate("/login");
    return false;
  }
  return true;
};

  const defaultAvatar =
    "https://cdn-icons-png.flaticon.com/512/149/149071.png";

  // ✅ Refresh permissions every 10s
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
        .catch((err) => console.error("Permission fetch error:", err));
    };
    fetchPermissions();
    const interval = setInterval(fetchPermissions, 10000);
    return () => clearInterval(interval);
  }, [loggedUser]);

  // ✅ Scroll to bottom on new messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // ✅ Fetch active users
  useEffect(() => {
    fetch("http://localhost:5000/getActiveUsers")
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          const formatted = data.users.map((u) => ({
            id: u.id,
            fullName: u.fullName || u.full_name || "",
            state: u.state || u.user_state || "",
            city: u.city || "",
            age: u.age || "N/A",
            gender: u.gender || "",
            avatar: u.image
              ? `http://localhost:5000${u.image}`
              : defaultAvatar,
          }));
          setChats(formatted);
        }
      })
      .catch((err) => console.error("Fetch users error:", err));
  }, []);

  const getChatKey = (u1, u2) => {
    const sorted = [u1.id, u2.id].sort();
    return `chat_${sorted[0]}_${sorted[1]}`;
  };

 const openChat = (contact) => {
  if (!currentUser.canChat) {
    alert("🚫 Please get membership plan to use Chat feature!");
    navigate("/membership");
    return;
  }
  setActiveChat(contact);
  const key = getChatKey(currentUser, contact);
  const old = JSON.parse(localStorage.getItem(key)) || [];
  setMessages(old);
};
const callUser = (contact) => {
  if (!currentUser.canCall) {
    alert("🚫 Please get membership plan to use Call feature!");
    navigate("/membership");
    return;
  }
  alert(`📞 Calling ${contact.fullName}...`);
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

  const toggleLike = (profile) => {
    const already = likedProfiles.find((p) => p.id === profile.id);
    const updated = already
      ? likedProfiles.filter((p) => p.id !== profile.id)
      : [...likedProfiles, profile];
    setLikedProfiles(updated);
    localStorage.setItem("likedProfiles", JSON.stringify(updated));
  };

  const filteredChats = chats.filter((chat) => {
    const q = (query || "").toLowerCase();
    const name = (chat.fullName || "").toLowerCase();
    const state = (chat.state || "").toLowerCase();
    const city = (chat.city || "").toLowerCase();
    const gender = (chat.gender || "").toLowerCase();

    const matchesQuery =
      name.includes(q) || state.includes(q) || city.includes(q);
    const matchesGender = genderFilter
      ? gender === genderFilter.toLowerCase()
      : true;
    return matchesQuery && matchesGender;
  });

  // ✅ Fullscreen Image Modal
  const ImageModal = ({ imageUrl, onClose }) => (
    <div
      className="position-fixed top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center bg-dark bg-opacity-75"
      style={{ zIndex: 2000 }}
      onClick={onClose}
    >
      <img
        src={imageUrl}
        alt="Profile"
        className="rounded shadow-lg"
        style={{
          maxWidth: "90%",
          maxHeight: "90%",
          objectFit: "contain",
          border: "3px solid white",
        }}
        onClick={(e) => e.stopPropagation()}
      />
      <button
        onClick={onClose}
        className="btn btn-light position-absolute top-0 end-0 m-3"
        style={{ fontSize: "1.2rem", borderRadius: "50%" }}
      >
        ✕
      </button>
    </div>
  );

  // ✅ Share Modal
  const ShareModal = ({ profile, onClose }) => (
    <div
      className="position-fixed top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center bg-dark bg-opacity-75"
      style={{ zIndex: 3000 }}
      onClick={onClose}
    >
      <div
        className="bg-light p-4 rounded-4 shadow-lg text-center"
        style={{ width: "320px" }}
        onClick={(e) => e.stopPropagation()}
      >
        <h5 className="fw-bold mb-3 text-dark">📤 Share Profile</h5>
        <img
          src={profile.avatar || defaultAvatar}
          alt={profile.fullName}
          className="rounded-circle mb-3 border border-3 border-warning"
          width="80"
          height="80"
        />
        <h6 className="fw-bold">{profile.fullName}</h6>
        <p className="mb-1">🏡 {profile.state}, {profile.city}</p>
        <p className="mb-3">🎂 Age: {profile.age}</p>

        <button
          className="btn btn-warning w-100 fw-bold"
          onClick={() => {
            navigator.clipboard.writeText(
              `Profile: ${profile.fullName}, ${profile.state}, ${profile.city}, Age ${profile.age}`
            );
            alert("Profile copied to clipboard ✅");
          }}
        >
          Copy Details
        </button>

        <button
          className="btn btn-outline-dark w-100 mt-2"
          onClick={onClose}
        >
          Close
        </button>
      </div>
    </div>
  );

  // ✅ Chat UI
  if (activeChat)
    return (
      <div className="d-flex flex-column vh-100 bg-light">
        <div className="bg-dark text-white d-flex align-items-center p-3 shadow-sm">
          <button className="btn btn-dark me-3" onClick={() => setActiveChat(null)}>
            <i className="bi bi-arrow-left"></i>
          </button>
          <img
            src={activeChat.avatar || defaultAvatar}
            alt={activeChat.fullName}
            onClick={() => setFullscreenImage(activeChat.avatar || defaultAvatar)}
            onError={(e) => (e.target.src = defaultAvatar)}
            className="rounded-circle me-2 border border-2 border-white"
            width="45"
            height="45"
            style={{ cursor: "pointer" }}
          />
          <div>
            <strong>{activeChat.fullName}</strong>
            <div className="text-success" style={{ fontSize: "0.85rem" }}>
              🟢 Active Now
            </div>
          </div>
        </div>

        <div className="flex-grow-1 overflow-auto p-3" style={{ backgroundColor: "#f0f2f5" }}>
          {messages.map((msg, i) => (
            <div
              key={i}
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

        {fullscreenImage && (
          <ImageModal imageUrl={fullscreenImage} onClose={() => setFullscreenImage(null)} />
        )}
      </div>
    );

  // ✅ Profile list
  return (
    <>
      <Navbar />
      <div className="profile bg-dark" style={{ minHeight: "100vh", width: "100%" }}>
        <div className="container py-4">
          <h5 className="fw-bold mb-3 text-white">Active Profiles</h5>

          <div className="mb-3 d-flex justify-content-center">
            <input
              type="text"
              placeholder="Search by name, state, or city..."
              className="form-control"
              style={{
                maxWidth: "520px",
                borderRadius: "25px",
                padding: "10px 15px",
              }}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>

          <div className="mb-3 d-flex justify-content-center gap-2">
            {["", "Male", "Female"].map((gender) => (
              <button
                key={gender}
                className={`btn btn-sm ${
                  genderFilter === gender ? "btn-warning" : "btn-outline-warning"
                }`}
                onClick={() => setGenderFilter(gender)}
              >
                {gender || "All"}
              </button>
            ))}
          </div>

          <div className="row g-3">
            {filteredChats.map((chat) => (
              <div className="col-12 col-sm-6 col-md-4 col-lg-3" key={chat.id}>
                <div
  className="p-3 rounded shadow-sm"
  style={{
    background:
      "linear-gradient(315deg, rgb(112 29 29), rgb(162 48 7 / 73%))",
    color: "white",
    borderRadius: "18px",
    boxShadow: "0 8px 24px rgba(0,0,0,0.25)",
  }}
>
  <div className="d-flex align-items-center mb-2 justify-content-between">
    <div className="d-flex align-items-center">
      <img
        src={chat.avatar || defaultAvatar}
        alt={chat.fullName}
        onError={(e) => (e.target.src = defaultAvatar)}
        onClick={() => setFullscreenImage(chat.avatar || defaultAvatar)} // 👈 Full DP open
        className="rounded-circle me-3 border border-2 border-white"
        width="50"
        height="50"
        style={{ cursor: "pointer" }}
      />
      <div>
        <strong>{chat.fullName}</strong>
        <p className="mb-0">
          {chat.state}, {chat.city}
        </p>
      </div>
    </div>

    <div className="d-flex align-items-center gap-2">
      {/* ❤️ Like Button */}
      <button
        className={`btn btn-sm like-btn ${
          likedProfiles.some((p) => p.id === chat.id) ? "liked" : ""
        }`}
        onClick={() => toggleLike(chat)}
      >
        <i
          className={`bi ${
            likedProfiles.some((p) => p.id === chat.id)
              ? "bi-heart-fill"
              : "bi-heart"
          }`}
        ></i>
      </button>

      {/* 🔗 Share Button */}
      <button
        className="btn btn-sm btn-outline-light rounded-circle"
        onClick={() => {
          const shareText = `💞 Check out this profile:
👤 Name: ${chat.fullName}
📍 Location: ${chat.city}, ${chat.state}
🎂 Age: ${chat.age || "N/A"}

See more on our site!`;
          const shareUrl = window.location.origin + `/moredetail/${chat.id}`;

          if (navigator.share) {
            navigator.share({
              title: chat.fullName,
              text: shareText,
              url: shareUrl,
            });
          } else {
            // fallback for browsers without native share
            const encodedText = encodeURIComponent(`${shareText}\n${shareUrl}`);
            const whatsappUrl = `https://wa.me/?text=${encodedText}`;
            window.open(whatsappUrl, "_blank");
          }
        }}
      >
        <i className="bi bi-share-fill"></i>
      </button>
    </div>

    <style>
      {`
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
  </div>

  <div className="d-flex gap-2 mt-2">
 <button
  className="btn btn-sm flex-grow-1 btn-warning"
  onClick={() => {
    if (!checkLogin()) return;
    callUser(chat);
  }}
>
  📞 Call
</button>

    <button
  className="btn btn-sm flex-grow-1 btn-warning"
  onClick={() => {
    if (!checkLogin()) return;
    openChat(chat);
  }}
>
  💬 Message
</button>

  <button
  className="btn btn-outline-light btn-sm flex-grow-1"
  onClick={() => {
    if (!checkLogin()) return;
    navigate(`/moredetail/${chat.id}`);
  }}
>
  🔗 More...
</button>

  </div>
</div>

              </div>
            ))}

            {filteredChats.length === 0 && (
              <p className="text-white text-center mt-3">
                No active profiles found
              </p>
            )}
          </div>
        </div>
      </div>

      {fullscreenImage && (
        <ImageModal imageUrl={fullscreenImage} onClose={() => setFullscreenImage(null)} />
      )}

      {/* ✅ Share Modal open */}
      {shareProfile && (
        <ShareModal profile={shareProfile} onClose={() => setShareProfile(null)} />
      )}

      <Footer />
    </>
  );
};

export default Moreprofile;
