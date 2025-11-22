import React, { useState, useEffect } from "react";

const SearchProfiles = ({ profiles }) => {
  const [query, setQuery] = useState("");
  const [filteredProfiles, setFilteredProfiles] = useState([]);

  useEffect(() => {
    if (query.trim() === "") {
      setFilteredProfiles([]);
      return;
    }
    const results = profiles.filter(
      (p) =>
        p.fullName.toLowerCase().includes(query.toLowerCase()) ||
        (p.city && p.city.toLowerCase().includes(query.toLowerCase())) ||
        (p.state && p.state.toLowerCase().includes(query.toLowerCase()))
    );
    setFilteredProfiles(results);
  }, [query, profiles]);

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#f5f5f7",
        padding: "20px",
        fontFamily: "Arial, sans-serif",
      }}
    >
      {/* Search Bar */}
      <div style={{ marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Search profiles..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          style={{
            width: "100%",
            padding: "12px 20px",
            borderRadius: "25px",
            border: "1px solid #ccc",
            boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
            outline: "none",
            fontSize: "16px",
            transition: "all 0.3s ease",
          }}
          onFocus={(e) => (e.target.style.boxShadow = "0 4px 12px rgba(0,0,0,0.2)")}
          onBlur={(e) => (e.target.style.boxShadow = "0 2px 6px rgba(0,0,0,0.1)")}
        />
      </div>

      {/* Search Results */}
      <div className="search-results">
        {filteredProfiles.length === 0 && query !== "" ? (
          <p style={{ textAlign: "center", color: "#888" }}>No profiles found</p>
        ) : (
          filteredProfiles.map((profile) => (
            <div
              key={profile.id}
              style={{
                display: "flex",
                alignItems: "center",
                backgroundColor: "#fff",
                padding: "15px",
                marginBottom: "12px",
                borderRadius: "15px",
                boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
                transition: "transform 0.2s ease, box-shadow 0.2s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "scale(1.02)";
                e.currentTarget.style.boxShadow = "0 6px 16px rgba(0,0,0,0.15)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1)";
                e.currentTarget.style.boxShadow = "0 4px 10px rgba(0,0,0,0.1)";
              }}
            >
              <img
                src={profile.avatar}
                alt={profile.fullName}
                style={{
                  width: "50px",
                  height: "50px",
                  borderRadius: "50%",
                  marginRight: "15px",
                  border: "2px solid #ddd",
                }}
              />
              <div>
                <strong style={{ fontSize: "16px" }}>{profile.fullName}</strong>
                <p style={{ margin: 0, fontSize: "14px", color: "#666" }}>
                  {profile.city}, {profile.state}
                </p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default SearchProfiles;
