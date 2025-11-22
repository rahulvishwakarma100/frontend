import React, { useEffect, useState } from "react";
import Footer from "./Footer";
import "bootstrap-icons/font/bootstrap-icons.css";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "./Navbar";
import axios from "axios";

const Settings = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  // ✅ Get logged user from localStorage
  const loggedUser = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    if (!loggedUser?.email) {
      navigate("/"); // Redirect to login if not logged in
      return;
    }

    // ✅ Fetch user data from backend
    axios
      .post("http://localhost:5000/getUserData", { email: loggedUser.email })
      .then((res) => {
        if (res.data.success && res.data.user) {
          setUser(res.data.user);
        } else {
          console.error("⚠️ User not found:", res.data);
        }
      })
      .catch((err) => console.error("❌ Error fetching user:", err));
  }, [loggedUser, navigate]);

  // ✅ Show loading while fetching
  if (!user) {
    return (
      <div
        className="d-flex justify-content-center align-items-center"
        style={{ height: "100vh", color: "white", background: "#111" }}
      >
        <h5>Loading profile...</h5>
      </div>
    );
  }

  return (
    <>
      <Navbar />

      <div
        className="d-flex flex-column justify-content-center align-items-center"
        style={{
          background: "linear-gradient(180deg, #0f0f0f, #1c1c1c)",
          minHeight: "80vh",
          color: "white",
          fontFamily: "'Poppins', sans-serif",
        }}
      >
        <div
          className="glass-card text-center px-4 py-5"
          style={{
            width: "90%",
            maxWidth: "400px",
            borderRadius: "20px",
            background: "rgba(255, 255, 255, 0.05)",
            backdropFilter: "blur(12px)",
            border: "1px solid rgba(255,255,255,0.1)",
            boxShadow: "0 8px 25px rgba(0,0,0,0.5)",
          }}
        >
          {/* ✅ Profile Picture */}
          <div className="mb-3">
           <img
  src={
    user.image?.startsWith("http")
      ? user.image
      : `http://localhost:5000${user.image}`
  }
  alt="User Profile"
  width="100"
  height="100"
  style={{
    borderRadius: "50%",
    border: "3px solid #fff",
    objectFit: "cover",
    boxShadow: "0 0 10px rgba(255,255,255,0.2)",
  }}
/>

          </div>

          {/* ✅ Name */}
          <h4 className="fw-bold mb-1">
            {user.full_name || user.name || loggedUser.name || "User"}
          </h4>

          {/* ✅ Membership */}
          <p
            className="fw-semibold mb-3"
            style={{ color: "#ffc107", fontSize: "0.95rem" }}
          >
            <i className="bi bi-gem me-1"></i>
            {user.membership || "Free Member"}
          </p>

          <hr className="my-3" style={{ borderColor: "rgba(255,255,255,0.1)" }} />

          {/* ✅ User Details */}
          <div className="text-start mb-3">
            <InfoLine icon="bi-person-badge" label="User ID" value={user.id} />
            <InfoLine
              icon="bi-check-circle"
              label="Status"
              value={user.status || "Active"}
              valueColor={user.status === "Active" ? "#00ff88" : "#ff5e5e"}
            />
            <InfoLine
              icon="bi-envelope"
              label="Email"
              value={user.email || loggedUser.email}
            />
            <InfoLine icon="bi-clock-history" label="Plan" value={user.plan || "Free"} />
          </div>

          <hr className="my-3" style={{ borderColor: "rgba(255,255,255,0.1)" }} />

          {/* ✅ Buttons */}
          <div className="d-grid gap-3 mt-4">
            <Link to="/membership">
              <button
                className="btn fw-bold"
                style={{
                  backgroundColor: "#ffb400",
                  border: "none",
                  borderRadius: "10px",
                  color: "#222",
                  transition: "0.3s",
                }}
              >
                <i className="bi bi-stars me-1"></i> Upgrade Plan
              </button>
            </Link>

            <button
              onClick={() => navigate("/myprofile", { state: { user } })}
              className="btn fw-bold"
              style={{
                backgroundColor: "transparent",
                border: "1px solid #ffb400",
                borderRadius: "10px",
                color: "#ffb400",
                transition: "0.3s",
              }}
            >
              <i className="bi bi-pencil me-1"></i> Edit Profile
            </button>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
};

// ✅ Reusable info line component
const InfoLine = ({ icon, label, value, valueColor }) => (
  <div className="d-flex justify-content-between align-items-center py-1">
    <span>
      <i className={`bi ${icon} me-2`} style={{ color: "#ddd" }}></i>
      {label}
    </span>
    <span className="fw-semibold" style={{ color: valueColor || "#fff" }}>
      {value || "Not Available"}
    </span>
  </div>
);

export default Settings;
