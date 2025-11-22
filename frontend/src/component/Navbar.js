import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import logo from "../component/images/logo.png";


const Navbar = () => {
  const navigate = useNavigate();
  const [userData, setUserData] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // ✅ On Load — LocalStorage se user & token leke verify karo
  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user")) || null;
    const token = localStorage.getItem("token");
    const userId = storedUser?.id;

    if (userId && token) {
      axios
        .get(`http://localhost:5000/api/user/${userId}`, {
          headers: { Authorization: `Bearer ${token}` },
        })
        .then((res) => {
          const user = res.data?.user || res.data;
          if (user && user.id) {
            setUserData(user);
            localStorage.setItem("user", JSON.stringify(user));
            setIsLoggedIn(true);
          } else {
            handleLogout(); // Invalid user
          }
        })
        .catch((err) => {
          console.error("❌ Error fetching user:", err);
          handleLogout(); // Error => logout
        });
    } else {
      setIsLoggedIn(false);
    }
  }, []);

  // ✅ Universal Cookie Cleaner
  const clearAllCookies = () => {
    try {
      document.cookie.split(";").forEach((cookie) => {
        const eqPos = cookie.indexOf("=");
        const name = eqPos > -1 ? cookie.substr(0, eqPos) : cookie;
        document.cookie = `${name}=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/`;
      });
    } catch (err) {
      console.warn("Cookie clear failed:", err);
    }
  };

  // ✅ FINAL: Full Secure Logout
  const handleLogout = async () => {
    try {
      const token = localStorage.getItem("token");

      // 🔥 Optional: Backend logout route
      if (token) {
        try {
          await axios.post(
            "http://localhost:5000/api/logout",
            {},
            { headers: { Authorization: `Bearer ${token}` } }
          );
        } catch (e) {
          console.warn("Backend logout skipped:", e.message);
        }
      }

      // 🔥 Clear all local & session storages
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      localStorage.clear();
      sessionStorage.clear();

      // 🔥 Clear all cookies
      clearAllCookies();

      // 🔥 Reset React state
      setUserData(null);
      setIsLoggedIn(false);

      // 🔥 Navigate back to login page
      navigate("/", { replace: true });

      // 🔥 Final reload (with cache bust)
      setTimeout(() => {
        window.location.href = "/";
        window.location.reload(true);
      }, 500);
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  // ✅ Display name safely
  const displayName =
    userData?.full_name || userData?.username || "User";

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark sticky-top px-3 shadow">
    <a className="navbar-brand fw-bold text-warning" href="/home">
  <img 
    src={logo}   // 👈 apna image path yahan do
    alt="MySite Logo" 
    style={{ height: "40px", marginRight: "8px" }} 
  />
  
</a>


      <div className="ms-auto d-flex align-items-center gap-3">
        {/* ✅ User Logged In */}
        {isLoggedIn && (
          <span className="text-white fw-semibold">
            👋 Welcome,&nbsp;
            <span className="text-warning">{displayName}</span>
          </span>
        )}

        {/* ✅ Buttons */}
        {!isLoggedIn ? (
          <>
            <a href="/login" className="btn btn-outline-light btn-sm">
              Sign In
            </a>
            <a href="/register" className="btn btn-warning btn-sm text-dark">
              Sign Up
            </a>
          </>
        ) : (
          <button className="btn btn-danger btn-sm" onClick={handleLogout}>
            Logout
          </button>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
