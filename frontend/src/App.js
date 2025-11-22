import React, { useEffect, useState } from "react";
import "./App.css";
import Home from "./component/home";
import "bootstrap/dist/js/bootstrap.bundle.min";
import "bootstrap/dist/css/bootstrap.css";
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import Moreprofile from "./component/Moreprofile";
import Moredetail from "./component/Moredetail";
import SignUpForm from "./component/SignUpForm";
import Attendance from "./Attendance";
import Dashboard from "./component/Dashboard";
import Login from "./component/Login";
import RegisterAndDetail from "./component/RegisterAndDetail";
import Settings from "./component/Settings";
import Notification from "./component/Notification";
import SearchProfiles from "./component/SearchProfiles";
import LikedProfiles from "./component/LikedProfiles";
import axios from "axios";
import MyProfile from "./component/MyProfile";
import MembershipPlans from "./component/MembershipPlans";
import Userview from "./component/Userview";
import ProtectedRoute from "./ProtectedRoute";

const App = () => {
  const [chats, setChats] = useState([]);
  const [users, setUsers] = useState([]);

  useEffect(() => {
    setChats([
      {
        id: 1,
        fullName: "Aman Sharma",
        state: "MP",
        city: "Bhopal",
        avatar: "https://randomuser.me/api/portraits/men/11.jpg",
        status: "online",
      },
      {
        id: 2,
        fullName: "Priya Verma",
        state: "MH",
        city: "Mumbai",
        avatar: "https://randomuser.me/api/portraits/women/12.jpg",
        status: "online",
      },
    ]);
  }, []);

  // Fetch users
  useEffect(() => {
    axios
      .get("http://localhost:5000/users")
      .then((res) => setUsers(res.data))
      .catch((err) => console.error("❌ Error fetching users:", err));
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        
        {/* Public Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUpForm />} />
        <Route path="/register" element={<RegisterAndDetail />} />

        {/* Protected Routes */}
        <Route
          path="/dashboard"
          element={
           
              <Dashboard />
            
          }
        />

        <Route
          path="/home"
          element={
          
              <Home />
   
          }
        />

        <Route
          path="/profile"
          element={
      
              <Moreprofile />
           
          }
        />

        <Route
          path="/moredetail/:id"
          element={
            <ProtectedRoute>
              <Moredetail />
            </ProtectedRoute>
          }
        />

        <Route
          path="/attendance"
          element={
            <ProtectedRoute>
              <Attendance />
            </ProtectedRoute>
          }
        />

        <Route
          path="/setting"
          element={
            <ProtectedRoute>
              <Settings />
            </ProtectedRoute>
          }
        />

        <Route
          path="/notification"
          element={
            <ProtectedRoute>
              <Notification />
            </ProtectedRoute>
          }
        />

        <Route
          path="/liked"
          element={
         
              <LikedProfiles />
          
          }
        />

        <Route
          path="/search"
          element={
            <ProtectedRoute>
              <SearchProfiles profiles={chats} />
            </ProtectedRoute>
          }
        />

        <Route
          path="/myprofile"
          element={
            <ProtectedRoute>
              <MyProfile />
            </ProtectedRoute>
          }
        />

        <Route
          path="/membership"
          element={
            <ProtectedRoute>
              <MembershipPlans />
            </ProtectedRoute>
          }
        />

        <Route
          path="/userview/:id"
          element={
          
              <Userview />
           
          }
        />

        {/* Default Route */}
        <Route path="/" element={<Navigate to="/home" />} />
        <Route path="*" element={<Navigate to="/login" />} />

      </Routes>
    </BrowserRouter>
  );
};

export default App;
