import React, { useEffect, useState } from "react";
import axios from "axios";
import "bootstrap-icons/font/bootstrap-icons.css";
import Navbar from "./Navbar";
import Footer from "./Footer";

const MyProfile = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const loggedUser = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    if (loggedUser?.email) {
      axios
        .post("http://localhost:5000/getUserData", { email: loggedUser.email })
        .then((res) => {
          if (res.data.success) setUser(res.data.user);
          setLoading(false);
        })
        .catch((err) => {
          console.error("Fetch error:", err);
          setLoading(false);
        });
    } else {
      setLoading(false);
    }
  }, [loggedUser]);

  if (loading)
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <div className="spinner-border text-warning" role="status"></div>
      </div>
    );

  if (!user)
    return (
      <div className="text-center mt-5 text-danger">
        <h5>User not found! Please log in again.</h5>
      </div>
    );

const profileImage = user.image
  ? user.image.startsWith("http")
    ? user.image
    : `http://localhost:5000${user.image}`
  : "https://i.pinimg.com/736x/63/f6/39/63f6391faa4c52309bbe8819ff32fa85.jpg";

  const profile = {
    name: user.full_name || "Not Filled",
    id: user.id || "Not Assigned",
    image: profileImage,
    age: user.age || "Not Filled",
    height: user.height || "Not Filled",
    profession: user.profession || "Not Filled",
    location: `${user.city || "Not Filled"}, ${user.user_state || "Not Filled"}`,
  };

  const renderSection = (title, items) => (
    <div
      className="mb-3 p-3 rounded-3"
      style={{
        background:
          "linear-gradient(315deg, rgba(172,119,41,0.9), rgba(195,94,57,1))",
        color: "white",
        boxShadow: "0 6px 18px rgba(0,0,0,0.25)",
        backdropFilter: "blur(8px)",
      }}
    >
      <h6 className="fw-bold mb-3 border-bottom pb-2">
        <i className="bi bi-folder2-open me-2"></i> {title}
      </h6>
      <div className="row">
        {items.map((item, idx) => (
          <div className="col-12 col-md-6 mb-2" key={idx}>
            <div className="d-flex align-items-center">
              <i
                className={`${item.icon} me-2`}
                style={{ color: "#ffdf91" }}
              ></i>
              <strong className="me-1">{item.label}:</strong>
              <span style={{ opacity: 0.9 }}>{item.value || "Not Filled"}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const personalDetails = [
    { label: "Marital Status", icon: "bi-people", value: user.marital_status },
    { label: "Gender", icon: "bi-gender-male", value: user.gender },
    { label: "Color", icon: "bi-droplet", value: user.color },
    { label: "Age", icon: "bi-egg", value: user.age },
    { label: "Height", icon: "bi-rulers", value: user.height },
    { label: "Weight", icon: "bi-barbell", value: user.weight },
    { label: "Diet", icon: "bi-egg-fried", value: user.diet },
    { label: "Disability", icon: "bi-toggle-on", value: user.disability },
    { label: "Blood Group", icon: "bi-heart", value: user.blood_group },
  ];

  const careerDetails = [
    { label: "Education", icon: "bi-award", value: user.education },
    { label: "Profession", icon: "bi-person-badge", value: user.profession },
    { label: "Income", icon: "bi-wallet2", value: user.income },
  ];

  const familyDetails = [
    { label: "Father Name", icon: "bi-person", value: user.father_name },
    { label: "Mother Name", icon: "bi-person-circle", value: user.mother_name },
  ];

  const contactDetails = [
    { label: "Mobile", icon: "bi-telephone", value: user.mobile },
    { label: "Email", icon: "bi-envelope", value: user.email },
    { label: "City", icon: "bi-map", value: user.city },
    { label: "State", icon: "bi-compass", value: user.user_state },
    { label: "Pincode", icon: "bi-key", value: user.pincode },
  ];

  return (
    <>
      <Navbar />
      <div
        className="container py-4"
        style={{
          color: "white",
          minHeight: "100vh",
          background:
            "linear-gradient(315deg, rgb(202 155 70), rgb(212 108 70))",
        }}
      >
        <div
          className="p-4 rounded-4 shadow-lg mb-4 d-flex flex-column flex-md-row align-items-center"
          style={{
            background:
              "linear-gradient(135deg, rgba(205,153,63,0.95), rgba(215,95,52,0.95))",
            border: "2px solid rgba(255,255,255,0.2)",
            boxShadow: "0 8px 20px rgba(0,0,0,0.3)",
            backdropFilter: "blur(8px)",
          }}
        >
          <img
            src={profile.image}
            alt={profile.name}
            className="me-md-4 mb-3 mb-md-0"
            width="300"
            height="300"
            style={{
              objectFit: "cover",
              borderRadius: "12px",
              border: "2px solid white",
            }}
          />
          <div className="text-center text-md-start">
            <h4 className="fw-bold mb-1">{profile.name}</h4>
            <p className="mb-1">Profile ID: {profile.id}</p>
            <p className="mb-1">
              <i className="bi bi-briefcase me-1"></i>
              {profile.profession}
            </p>
            <p className="mb-1">
              <i className="bi bi-rulers me-1"></i>
              {profile.height}
            </p>
            <p className="mb-0">
              <i className="bi bi-geo-alt me-1"></i>
              {profile.location}
            </p>
          </div>
        </div>

        {renderSection("Personal Details", personalDetails)}
        {renderSection("Career Details", careerDetails)}
        {renderSection("Family Details", familyDetails)}
        {renderSection("Contact Details", contactDetails)}
      </div>
      <Footer />
    </>
  );
};

export default MyProfile;
