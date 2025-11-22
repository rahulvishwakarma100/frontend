import React, { useEffect, useState } from "react";
import "../App.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import { Link } from "react-router-dom";
import Chat from "./Chat";
import Footer from "./Footer";
import Navbar from "./Navbar";
import axios from "axios";

const Home = () => {
  const [activeChat, setActiveChat] = useState(null);
  const [likedProfiles, setLikedProfiles] = useState(
    () => JSON.parse(localStorage.getItem("likedProfiles")) || []
  );
  const [user, setUser] = useState(null);
  const [profiles, setProfiles] = useState([
    {
      id: 1,
      name: "Ananya Sharma",
      age: 26,
      gender: "Bride",
      title: "Software Engineer",
      image:
        "https://i.pinimg.com/736x/63/f6/39/63f6391faa4c52309bbe8819ff32fa85.jpg",
      address: "Mumbai",
      detail: "More Detail",
    },
    {
      id: 2,
      name: "Priya Mehra",
      age: 24,
      gender: "Bride",
      title: "Fashion Designer",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQhA4F-yTX2s8hqQTd3AtLUaJOy00yNpGMBBHrwjjjb82lRZI7PR3BfZFFImvpmEUFsjLg&usqp=CAU",
      address: "Delhi",
      detail: "More Detail",
    },
    {
      id: 3,
      name: "Riya Patel",
      age: 27,
      gender: "Bride",
      title: "Digital Marketer",
      image: "https://photosvibe.in/wp-content/uploads/cute-girl-pic11.jpg",
      address: "Ahmedabad",
      detail: "More Detail",
    },
    {
      id: 4,
      name: "Sneha Roy",
      age: 25,
      gender: "Bride",
      title: "HR Executive",
      image: "https://photosvibe.in/wp-content/uploads/girl-dp13.jpg",
      address: "Kolkata",
      detail: "More Detail",
    },
    {
      id: 5,
      name: "Rahul Singh",
      age: 28,
      gender: "Groom",
      title: "Civil Engineer",
      image:
        "https://i.pinimg.com/736x/04/8e/46/048e462b1fbe9e253e4540e3a91306d9.jpg",
      address: "Bhopal",
      detail: "More Detail",
    },
    {
      id: 6,
      name: "Aman Verma",
      age: 30,
      gender: "Groom",
      title: "Bank Manager",
      image:
        "https://i.pinimg.com/736x/56/2c/9d/562c9d6a17a4a78f8b5f8d8ef1deff78.jpg",
      address: "Indore",
      detail: "More Detail",
    },
  ]);

  const [filters, setFilters] = useState({
    lookingFor: "",
    ageFrom: "",
    ageTo: "",
  });

  // ✅ appliedFilters for search button
  const [appliedFilters, setAppliedFilters] = useState({
    lookingFor: "",
    ageFrom: "",
    ageTo: "",
  });

  const handleSearch = () => {
    setAppliedFilters(filters);
  };

  // ✅ Fetch logged-in user from backend by ID
  useEffect(() => {
    const loggedUser = JSON.parse(localStorage.getItem("loggedInUser"));
    if (loggedUser && loggedUser.id) {
      axios
        .get(`http://localhost:5000/user/${loggedUser.id}`)
        .then((res) => {
          if (res.data.success) setUser(res.data.user);
        })
        .catch((err) => console.error("Error fetching user:", err));
    }
  }, []);

  // ✅ Toggle like/unlike
  const toggleLike = (profile) => {
    const isAlreadyLiked = likedProfiles.some((p) => p.id === profile.id);
    const updatedLikes = isAlreadyLiked
      ? likedProfiles.filter((p) => p.id !== profile.id)
      : [...likedProfiles, profile];
    setLikedProfiles(updatedLikes);
    localStorage.setItem("likedProfiles", JSON.stringify(updatedLikes));
  };

  const isLiked = (profile) => likedProfiles.some((p) => p.id === profile.id);

  // ✅ Filter logic based on appliedFilters
  const filteredProfiles = profiles.filter((profile) => {
    const { lookingFor, ageFrom, ageTo } = appliedFilters;
    const matchesGender =
      !lookingFor || profile.gender === lookingFor;
    const matchesAgeFrom = !ageFrom || profile.age >= parseInt(ageFrom);
    const matchesAgeTo = !ageTo || profile.age <= parseInt(ageTo);
    return matchesGender && matchesAgeFrom && matchesAgeTo;
  });

  // ✅ Chat open hone par Chat.js render hoga
  if (activeChat)
    return <Chat contact={activeChat} goBack={() => setActiveChat(null)} />;

  return (
    <>
      <Navbar />

      {user && (
        <div className="text-center bg-dark text-light py-2 shadow-sm">
          <h6 className="m-0">
            Welcome, <span className="text-warning">{user.name}</span> (
            {user.email})
          </h6>
        </div>
      )}

      {/* ✅ Search Section */}
      <section
        className="search_pro py-4"
        style={{ background: "linear-gradient(120deg, #1f1f1f, #121212)" }}
      >
        <div className="container">
          <div
            className="card p-4 shadow-lg"
            style={{
              borderRadius: "15px",
              background: "#2c2c2c",
            }}
          >
            <h5 className="text-warning mb-3">
              Set a Simple Tradition With Love
            </h5>
            <div className="row g-3">
              <div className="col-md-3">
                <select
                  className="form-select"
                  value={filters.lookingFor}
                  onChange={(e) =>
                    setFilters({ ...filters, lookingFor: e.target.value })
                  }
                >
                  <option value="">I am looking for a</option>
                  <option value="Groom">Groom</option>
                  <option value="Bride">Bride</option>
                </select>
              </div>
              <div className="col-md-3">
                <select
                  className="form-select"
                  value={filters.ageFrom}
                  onChange={(e) =>
                    setFilters({ ...filters, ageFrom: e.target.value })
                  }
                >
                  <option value="">Age From</option>
                  {[18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30].map(
                    (age) => (
                      <option key={age} value={age}>
                        {age}
                      </option>
                    )
                  )}
                </select>
              </div>
              <div className="col-md-3">
                <select
                  className="form-select"
                  value={filters.ageTo}
                  onChange={(e) =>
                    setFilters({ ...filters, ageTo: e.target.value })
                  }
                >
                  <option value="">To</option>
                  {[18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30].map(
                    (age) => (
                      <option key={age} value={age}>
                        {age}
                      </option>
                    )
                  )}
                </select>
              </div>
              <div className="col-md-3 d-flex align-items-end">
                <button
                  className="btn btn-warning w-100 fw-bold"
                  onClick={handleSearch}
                >
                  Search
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ✅ Profile Cards */}
      <section className="profile-wrapper bg-dark py-5 mb-5">
        <div className="container">
          <h4 className="text-warning mb-4 text-center">New Profiles</h4>
          <div className="row g-4">
            {filteredProfiles.length > 0 ? (
              filteredProfiles.map((profile) => (
                <div
                  className="col-12 col-sm-6 col-md-4 col-lg-3"
                  key={profile.id}
                >
                  <div
                    className="card profile-card h-100 shadow-lg border-0"
                    style={{
                      borderRadius: "15px",
                      overflow: "hidden",
                      transition: "transform 0.3s",
                      background: "#1e1e1e",
                    }}
                  >
                    <img
                      src={profile.image}
                      className="card-img-top img-fluid"
                      alt={profile.name}
                    />
                    <div className="card-body d-flex flex-column justify-content-between text-white">
                      <div className="d-flex justify-content-between align-items-center">
                        <h5 className="card-title mb-1">
                          {profile.name}, {profile.age}
                        </h5>
                        {/* <span
                          className={`btn btn-sm ${
                            isLiked(profile)
                              ? "btn-danger"
                              : "btn-outline-danger"
                          }`}
                          onClick={() => toggleLike(profile)}
                        >
                          ❤️
                        </span> */}
                      </div>
                      <p className="small mb-1 text-warning">{profile.title}</p>
                      <p className="card-text small text-light">
                        <i className="bi bi-geo-alt me-1"></i>
                        {profile.address}
                      </p>
                      <div className="d-flex gap-2 mt-3">
                        <Link
                          to="#"
                          className="btn btn-warning btn-sm flex-fill text-center"
                        >
                          <i className="bi bi-telephone me-1"></i> Call
                        </Link>
                        <button
                          className="btn btn-success btn-sm flex-fill"
                          onClick={() => setActiveChat(profile)}
                        >
                          <i className="bi bi-chat-dots me-1"></i> Message
                        </button>
                        <Link
                          to="/moredetail"
                          className="btn btn-outline-primary btn-sm flex-fill text-center text-decoration-none"
                        >
                          <i className="bi bi-chevron-right"></i> More
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-center text-secondary">
                No profiles found for selected filters.
              </p>
            )}
          </div>
        </div>
      </section>

      <Footer />

      <style>{`
        .profile-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 15px 35px rgba(255, 215, 0, 0.3);
        }
      `}</style>
    </>
  );
};

export default Home;
