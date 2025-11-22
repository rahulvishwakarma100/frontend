import React, { useState } from "react";
import "bootstrap-icons/font/bootstrap-icons.css";
import Footer from "./Footer";
import Chat from "./Chat"; // Chat component

const Notification = () => {
  // 1st Section: Chat & Likes
  const initialNotifications = [
    { id: 1, type: "chat", name: "Ananya Sharma", message: "Hi! I liked your profile.", time: "2 min ago" },
    { id: 2, type: "like", name: "Sneha Roy", message: "Sneha liked your profile 💖", time: "10 min ago" },
    { id: 3, type: "chat", name: "Priya Singh", message: "Hello! Can we connect?", time: "1 hour ago" },
    { id: 4, type: "like", name: "Riya Patel", message: "Riya liked your profile 💖", time: "2 hours ago" },
    { id: 5, type: "chat", name: "Aman Sharma", message: "Hey! How are you?", time: "3 hours ago" },
    { id: 6, type: "like", name: "Priya Mehra", message: "Priya liked your profile 💖", time: "5 hours ago" },
    { id: 7, type: "chat", name: "Sneha Roy", message: "Are you available for a chat?", time: "6 hours ago" },
    { id: 8, type: "like", name: "Ananya Sharma", message: "Ananya liked your profile 💖", time: "Yesterday" },
    { id: 9, type: "chat", name: "Riya Patel", message: "Can we talk about your hobbies?", time: "Yesterday" },
    { id: 10, type: "like", name: "Priya Singh", message: "Priya liked your profile 💖", time: "2 days ago" },
    { id: 11, type: "chat", name: "Aman Sharma", message: "Good morning!", time: "2 days ago" },
    { id: 12, type: "like", name: "Sneha Roy", message: "Sneha liked your profile 💖", time: "3 days ago" },
  ];

  const friendRequests = [
    { id: 101, name: "Aman Verma", mutual: "3 mutual friends", avatar: "https://randomuser.me/api/portraits/men/45.jpg" },
    { id: 102, name: "Kavya Mishra", mutual: "1 mutual friend", avatar: "https://randomuser.me/api/portraits/women/44.jpg" },
  ];

  const [notifications, setNotifications] = useState(initialNotifications);
  const [filter, setFilter] = useState("all");
  const [activeChat, setActiveChat] = useState(null);

  const getIcon = (type) => {
    if (type === "chat") return <i className="bi bi-chat-dots-fill icon text-info me-2"></i>;
    if (type === "like") return <i className="bi bi-heart-fill icon text-danger me-2"></i>;
    return null;
  };

  const filteredNotifications = notifications.filter(
    (note) => filter === "all" || note.type === filter
  );

  const markAllAsRead = () => alert("All marked as read ✅");
  const clearAll = () => setNotifications([]);

  // Chat open
  const handleAction = (note) => {
    if (note.type === "chat") {
      setActiveChat(note);
    } else {
      alert(`Viewing profile of ${note.name}`);
    }
  };

  const acceptRequest = (name) => alert(`Accepted ${name}'s request ✅`);
  const declineRequest = (name) => alert(`Declined ${name}'s request ❌`);

  // Agar active chat hai, Chat component dikhao
  if (activeChat) return <Chat contact={activeChat} goBack={() => setActiveChat(null)} />;

  return (
    <>
      <div className="container py-4 px-2 px-md-4">
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/animate.css/4.1.1/animate.min.css"
        />
        <style>{`
          body { background: linear-gradient(135deg, #0f2027, #203a43, #2c5364); }
          .notification-card, .request-card {
            background: linear-gradient(145deg, #23263b, #1c1e2e);
            border-radius: 12px;
            padding: 16px;
            color: #f1f1f1;
            box-shadow: 0 4px 12px rgba(255, 193, 7, 0.1);
            transition: all 0.3s ease;
          }
          .notification-card:hover, .request-card:hover {
            transform: translateY(-4px);
            background: linear-gradient(145deg, #2a2e45, #1e2033);
          }
          .notification-card .icon { font-size: 1.6rem; margin-right: 12px; }
          .notification-card strong { color: #ffc107; }
          .notification-card small { color: #bbb; }
          .btn-group-custom button { margin-right: 8px; margin-bottom: 8px; }
          .badge-notify { font-size: 0.7rem; background-color: red; position: absolute; top: -2px; right: -6px; }
          .avatar { width: 45px; height: 45px; border-radius: 50%; object-fit: cover; margin-right: 12px; border: 2px solid #ffc107; }
          .action-btn { font-size: 0.75rem; border-radius: 20px; padding: 4px 10px; margin-left: 6px; }
          @media (max-width: 576px) {
            .notification-card { padding: 12px; }
            .btn-sm { font-size: 0.75rem; padding: 4px 8px; }
            .action-btn { width: 100%; margin-top: 8px; }
          }
        `}</style>

        {/* =================== SECTION 1 ================== */}
        <div className="mb-5">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h5 className="text-light mb-0">
              <i className="bi bi-bell-fill text-warning me-2"></i> Chat & Likes
            </h5>
            <div>
              <button className="btn btn-sm btn-outline-warning me-2" onClick={markAllAsRead}>Mark All as Read</button>
              <button className="btn btn-sm btn-outline-danger" onClick={clearAll}>Clear All</button>
            </div>
          </div>

          <div className="btn-group-custom mb-3">
            <button className={`btn btn-sm ${filter === "all" ? "btn-warning" : "btn-outline-warning"}`} onClick={() => setFilter("all")}>All</button>
            <button className={`btn btn-sm ${filter === "chat" ? "btn-info text-white" : "btn-outline-info"}`} onClick={() => setFilter("chat")}>Chats</button>
            <button className={`btn btn-sm ${filter === "like" ? "btn-danger" : "btn-outline-danger"}`} onClick={() => setFilter("like")}>Likes</button>
          </div>

          {filteredNotifications.length === 0 ? (
            <div className="text-light text-center mt-3">No notifications found.</div>
          ) : (
            filteredNotifications.map((note) => (
              <div key={note.id} className="notification-card mb-3 animate__animated animate__fadeInUp">
                <div className="d-flex align-items-start justify-content-between flex-wrap">
                  <div className="d-flex">
                    {getIcon(note.type)}
                    <div>
                      <strong>{note.name}</strong>
                      <div>{note.message}</div>
                      <small>{note.time}</small>
                    </div>
                  </div>
                  <div className="mt-2 mt-sm-0">
                    <button className="btn btn-sm btn-outline-light" onClick={() => handleAction(note)}>
                      {note.type === "chat" ? "Reply" : "View Profile"}
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      <Footer/>
    </>
  );
};

export default Notification;
