// Userview.js
import React, { useEffect, useState } from "react";
import { useParams, useLocation, useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import Footer from "./Footer";
import Navbar from "./Navbar";

const API = "http://localhost:5000";

const Userview = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const location = useLocation();
  const stateUser = location.state || null;
  const [user, setUser] = useState(stateUser || {});
  const [loading, setLoading] = useState(!stateUser);
  const [editMode, setEditMode] = useState(false); // 🔥 NEW
  const [editedUser, setEditedUser] = useState({}); // 🔥 NEW

  const handleChange = (field, value) => {
    setEditedUser((prev) => ({ ...prev, [field]: value }));
  };

  const saveChanges = async () => {
    try {
      const res = await fetch(`${API}/api/user/update/${user.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editedUser),
      });

      const data = await res.json();

      if (data.success) {
        setUser((prev) => ({ ...prev, ...editedUser }));
        setEditMode(false);
        alert("Profile Updated Successfully!");
      } else {
        alert("Update Failed!");
      }
    } catch (err) {
      console.log(err);
      alert("Error updating profile!");
    }
  };

  const showValue = (val) => {
    if (!val) return "Not Filled";
    if (user?.show_contact === "yes" || user?.show_contact === true) {
      return val;
    } else {
      return "Hidden";
    }
  };

  // Fetch user if not passed via state
  useEffect(() => {
    if (stateUser) {
      setUser(stateUser);
      setEditedUser(stateUser);
      setLoading(false);
      return;
    }

    if (!id) {
      setLoading(false);
      return;
    }

    setLoading(true);
    fetch(`${API}/api/user/${id}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.user) {
          setUser(data.user);
          setEditedUser(data.user);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error("Fetch error:", err);
        setLoading(false);
      });
  }, [id, stateUser]);

  // Fallback Image
  const defaultAvatar =
    "https://cdn-icons-png.flaticon.com/512/149/149071.png";

  const profileImage =
    user?.image && user?.image.trim() !== ""
      ? user.image.startsWith("http")
        ? user.image
        : `${API}${user.image.replace(/\\/g, "/").startsWith("/") ? user.image.replace(/\\/g, "/") : "/" +
            user.image.replace(/\\/g, "/")
          }`
      : defaultAvatar;

  const profile = {
    name: user?.full_name || "Not Filled",
    id: user?.id || "Not Assigned",
    image: profileImage,
    age: user?.age || "Not Filled",
    height: user?.height || "Not Filled",
    profession: user?.profession || "Not Filled",
    location: `${user?.city || "Not Filled"}, ${user?.user_state || "Not Filled"}`,
  };

  // 🔥 Single function to render a section WITH edit mode support
  const renderSection = (title, items) => (
    <div
      className="mb-3 p-3 rounded-3"
      style={{
        background:
          "linear-gradient(315deg, rgba(172, 119, 41, 0.9), rgba(195, 94, 57, 1))",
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

              {/* 🔥 Edit Mode ON → Input box */}
              {editMode ? (
                <input
                  type="text"
                  className="form-control form-control-sm"
                  style={{ maxWidth: "180px" }}
                  value={editedUser[item.field] || ""}
                  onChange={(e) => handleChange(item.field, e.target.value)}
                />
              ) : (
                <span style={{ opacity: 0.95 }}>
                  {item.value || item.info || "Not Filled"}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  // 🔥 All fields mapped with edit 'field'
  const contacts = [
    { label: "Mobile No", icon: "bi-telephone", info: showValue(user?.mobile), field: "mobile" },
    { label: "Father’s Contact No", icon: "bi-telephone", info: user?.father_contact, field: "father_contact" },
    { label: "Whatsapp No", icon: "bi-whatsapp", info: user?.whatsapp, field: "whatsapp" },
    { label: "Email", icon: "bi-envelope", info: user?.email, field: "email" },
    { label: "Present Address", icon: "bi-geo-alt", value: user?.present_address, field: "present_address" },
    { label: "Permanent Address", icon: "bi-key", value: user?.permanent_address, field: "permanent_address" },
  ];

  const details = [
    { label: "Gotra", icon: "bi-snow", value: user?.gotra, field: "gotra" },
    { label: "Subcaste", icon: "bi-diagram-3", value: user?.subcaste, field: "subcaste" },
    { label: "Mother Tongue", icon: "bi-translate", value: user?.mother_tongue, field: "mother_tongue" },
    { label: "Date Of Birth", icon: "bi-calendar", value: user?.dob, field: "dob" },
    { label: "Time Of Birth", icon: "bi-clock", value: user?.tob, field: "tob" },
    { label: "Place Of Birth", icon: "bi-geo-alt", value: user?.pob, field: "pob" },
    { label: "Zodiac", icon: "bi-star-fill", value: user?.zodiac, field: "zodiac" },
    { label: "Manglik Status", icon: "bi-triangle", value: user?.manglik, field: "manglik" },
    { label: "Nakshatra", icon: "bi-calendar3", value: user?.nakshatra, field: "nakshatra" },
  ];

  const careerDetails = [
    { label: "Education", icon: "bi-award", value: user?.education, field: "education" },
    { label: "Education Detail", icon: "bi-info-circle", value: user?.education_detail, field: "education_detail" },
    { label: "Profession", icon: "bi-person-badge", value: user?.profession, field: "profession" },
    { label: "Occupation", icon: "bi-briefcase", value: user?.occupation, field: "occupation" },
    { label: "Occupation Detail", icon: "bi-info-circle", value: user?.occupation_detail, field: "occupation_detail" },
    { label: "Annual Income", icon: "bi-wallet2", value: user?.income, field: "income" },
  ];

  const familyDetails = [
    { label: "Father's Name", icon: "bi-person", value: user?.father_name, field: "father_name" },
    { label: "Father's Occupation", icon: "bi-briefcase", value: user?.father_occupation, field: "father_occupation" },
    { label: "Mother's Name", icon: "bi-person-circle", value: user?.mother_name, field: "mother_name" },
    { label: "Mother's Occupation", icon: "bi-briefcase", value: user?.mother_occupation, field: "mother_occupation" },
    { label: "Married Brothers", icon: "bi-people-fill", value: user?.married_brothers, field: "married_brothers" },
    { label: "Unmarried Brothers", icon: "bi-people", value: user?.unmarried_brothers, field: "unmarried_brothers" },
    { label: "Married Sisters", icon: "bi-people-fill", value: user?.married_sisters, field: "married_sisters" },
    { label: "Unmarried Sisters", icon: "bi-people", value: user?.unmarried_sisters, field: "unmarried_sisters" },
    { label: "Maternal Uncle Name", icon: "bi-person", value: user?.maternal_uncle_name, field: "maternal_uncle_name" },
    { label: "Maternal Uncle Gotra", icon: "bi-snow", value: user?.maternal_uncle_gotra, field: "maternal_uncle_gotra" },
    { label: "House", icon: "bi-house", value: user?.house, field: "house" },
    { label: "Car", icon: "bi-car-front", value: user?.car, field: "car" },
  ];

  const personalDetails = [
    { label: "Marital Status", icon: "bi-people", value: user?.marital_status, field: "marital_status" },
    { label: "Gender", icon: "bi-gender-male", value: user?.gender, field: "gender" },
    { label: "Color", icon: "bi-droplet", value: user?.color, field: "color" },
    { label: "Age", icon: "bi-egg", value: user?.age, field: "age" },
    { label: "Height", icon: "bi-rulers", value: user?.height, field: "height" },
    { label: "Weight", icon: "bi-barbell", value: user?.weight, field: "weight" },
    { label: "Diet", icon: "bi-egg-fried", value: user?.diet, field: "diet" },
    { label: "Disability", icon: "bi-toggle-on", value: user?.disability, field: "disability" },
    { label: "Blood Group", icon: "bi-circle-fill", value: user?.blood_group, field: "blood_group" },
    { label: "Profile Created By", icon: "bi-person-circle", value: user?.profile_created_by, field: "profile_created_by" },
    { label: "Country", icon: "bi-flag", value: user?.country, field: "country" },
    { label: "State", icon: "bi-compass", value: user?.user_state, field: "user_state" },
    { label: "City", icon: "bi-map", value: user?.city, field: "city" },
    { label: "Town", icon: "bi-key", value: user?.town, field: "town" },
  ];

  if (loading) return (
    <>
  
      <div className="container text-center py-5">
        <div className="spinner-border text-warning"></div>
        <p className="mt-3">Loading profile...</p>
      </div>
    </>
  );

  return (
    <>
     

      <div
        className="container py-4"
        style={{
          color: "white",
          minHeight: "100vh",
          background:
            "linear-gradient(315deg, rgb(202 155 70), rgb(212 108 70))",
        }}
      >
        <button onClick={() => navigate(-1)} className="btn btn-light mb-3">
          ← Back
        </button>

        {/* 🔥 Edit Button */}
        <div className="mb-3">
          {!editMode ? (
            <button
              className="btn btn-dark"
              onClick={() => setEditMode(true)}
            >
              ✏️ Edit Profile
            </button>
          ) : (
            <>
              <button
                className="btn btn-success me-2"
                onClick={saveChanges}
              >
                ✔ Save
              </button>
              <button
                className="btn btn-danger"
                onClick={() => {
                  setEditMode(false);
                  setEditedUser(user);
                }}
              >
                ✖ Cancel
              </button>
            </>
          )}
        </div>

        {/* Profile Header */}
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

        {/* All Sections */}
        {renderSection("Personal Details", personalDetails)}
        {renderSection("Horoscope Details", details)}
        {renderSection("Career Details", careerDetails)}
        {renderSection("Family Details", familyDetails)}
        {renderSection("Contact Details", contacts)}
      </div>

  
    </>
  );
};

export default Userview;
