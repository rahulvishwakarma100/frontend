import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { useNavigate } from "react-router-dom";

const MembershipPlans = () => {
  const navigate = useNavigate();

  const plans = [
    {
      id: 1,
      title: "Gold Membership",
      price: "$9.99 / month",
      color: "linear-gradient(315deg, #cda434, #d46c46)",
      glow: "0 0 15px rgba(255, 193, 7, 0.6)",
      features: [
        "Unlimited Likes ❤️",
        "Chat Access 💬",
        "Voice & Video Calls 📞",
        "Priority Support ⭐",
      ],
      buttonColor: "#f8c146",
    },
    {
      id: 2,
      title: "Premium Membership",
      price: "$19.99 / month",
      color: "linear-gradient(315deg, #701d1d, rgba(162, 48, 7, 0.73))",
      glow: "0 0 18px rgba(255, 90, 60, 0.7)",
      features: [
        "All Gold Features",
        "Verified Badge ✅",
        "Profile Boost 🚀",
        "Exclusive Matches 💎",
      ],
      buttonColor: "#ff5c33",
    },
  ];

  return (
    <>
      <Navbar />

      <div
        style={{
          width: "100%",
          minHeight: "100vh",
          background: "linear-gradient(315deg, #701d1d, #d46c46)",
          color: "white",
          fontFamily: "'Poppins', sans-serif",
        }}
        className="d-flex flex-column align-items-center py-5"
      >
        {/* 🔙 Back Button */}
        <div className="container mb-4 d-flex justify-content-start">
          <button
            onClick={() => navigate(-1)}
            className="btn btn-outline-light d-flex align-items-center"
            style={{
              borderRadius: "30px",
              padding: "6px 15px",
              fontWeight: "600",
              border: "2px solid #ffb400",
              color: "#ffb400",
              transition: "0.3s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = "#ffb400";
              e.currentTarget.style.color = "#222";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "transparent";
              e.currentTarget.style.color = "#ffb400";
            }}
          >
            <i className="bi bi-arrow-left me-2"></i> Back
          </button>
        </div>

        {/* 💫 Heading */}
        <h2
          className="fw-bold mb-5 text-center"
          style={{
            letterSpacing: "1px",
            textShadow: "0 0 15px rgba(255,255,255,0.2)",
          }}
        >
          💫 Membership Plans 💫
        </h2>

        {/* 🧩 Cards */}
        <div className="container">
          <div className="row justify-content-center g-4">
            {plans.map((plan) => (
              <div className="col-12 col-md-6 col-lg-4" key={plan.id}>
                <div
                  className="p-4 rounded-4 text-center position-relative overflow-hidden"
                  style={{
                    background: plan.color,
                    border: "2px solid rgba(255,255,255,0.3)",
                    boxShadow: `${plan.glow}, 0 8px 24px rgba(0,0,0,0.3)`,
                    transition: "all 0.35s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "translateY(-8px)";
                    e.currentTarget.style.boxShadow =
                      `0 0 25px ${plan.buttonColor}, 0 8px 28px rgba(0,0,0,0.5)`;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.boxShadow = `${plan.glow}, 0 8px 24px rgba(0,0,0,0.3)`;
                  }}
                >
                  {/* Header glow effect */}
                  <div
                    style={{
                      position: "absolute",
                      top: 0,
                      left: 0,
                      width: "100%",
                      height: "6px",
                      background: plan.buttonColor,
                      boxShadow: `0 0 15px ${plan.buttonColor}`,
                    }}
                  ></div>

                  <h3 className="fw-bold mt-3 mb-2">{plan.title}</h3>
                  <h4 className="fw-semibold mb-4" style={{ color: "#fff6dc" }}>
                    {plan.price}
                  </h4>

                  <ul
                    className="list-unstyled mb-4 text-start mx-auto"
                    style={{ maxWidth: "260px" }}
                  >
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="mb-2">
                        ✅ {feature}
                      </li>
                    ))}
                  </ul>

                  <button
                    className="btn fw-bold px-4 py-2 rounded-pill"
                    style={{
                      background: plan.buttonColor,
                      border: "none",
                      color: "#fff",
                      boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
                    }}
                    onClick={() => alert(`You selected ${plan.title}`)}
                  >
                    Choose Plan
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default MembershipPlans;
