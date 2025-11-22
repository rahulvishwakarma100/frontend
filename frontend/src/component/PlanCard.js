import React from "react";

const PlanCard = () => {
  return (
    <div
      className="d-flex justify-content-center align-items-center py-5"
      style={{
        minHeight: "80vh",
        background: "linear-gradient(135deg, #f6d365, #fda085)",
        fontFamily: "'Poppins', sans-serif",
      }}
    >
      <div
        className="plan-card p-4 text-center shadow-lg"
        style={{
          background: "rgba(0,0,0,0.35)",
          backdropFilter: "blur(15px)",
          borderRadius: "20px",
          border: "1px solid rgba(255,255,255,0.25)",
          boxShadow: "0 15px 40px rgba(0,0,0,0.3)",
          width: "350px",
          color: "#fff",
          transition: "transform 0.3s, box-shadow 0.3s",
        }}
      >
        {/* Pricing */}
        <div className="mb-3">
          <span
            style={{
              fontSize: "2rem",
              fontWeight: "700",
              color: "#ffeb3b",
            }}
          >
            $49 <small style={{ fontSize: "1rem", color: "#fff" }}>/ mo</small>
          </span>
        </div>

        {/* Plan Title */}
        <p
          className="fw-bold mb-3"
          style={{ fontSize: "1.4rem", letterSpacing: "0.5px" }}
        >
          Professional
        </p>

        {/* Plan Description */}
        <p
          className="mb-4"
          style={{ fontSize: "0.95rem", color: "rgba(255,255,255,0.85)" }}
        >
          Perfect for established teams who are running a medium to large business.
        </p>

        {/* Features */}
        <ul className="list-unstyled text-start mb-4">
          {["20 Team Members", "Plan Team Meetings", "File Sharing"].map(
            (feature, idx) => (
              <li
                key={idx}
                className="d-flex align-items-center mb-2"
                style={{ fontSize: "0.95rem" }}
              >
                <i
                  className="bi bi-check-circle-fill text-success me-2"
                  style={{ fontSize: "1.1rem" }}
                ></i>
                {feature}
              </li>
            )
          )}
        </ul>

        {/* Action Button */}
        <div>
          <a
            href="#"
            className="btn fw-bold"
            style={{
              background: "linear-gradient(135deg, #ffb400, #ff8c00)",
              color: "#222",
              borderRadius: "12px",
              padding: "10px 25px",
              fontSize: "0.95rem",
              textDecoration: "none",
              transition: "all 0.3s ease",
            }}
            onMouseEnter={(e) =>
              (e.target.style.transform = "scale(1.05)")
            }
            onMouseLeave={(e) => (e.target.style.transform = "scale(1)")}
          >
            Choose Plan
          </a>
        </div>
      </div>
    </div>
  );
};

export default PlanCard;
