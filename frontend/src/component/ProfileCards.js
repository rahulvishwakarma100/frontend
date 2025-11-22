import React from "react";
import 'bootstrap-icons/font/bootstrap-icons.css';
import './ProfileCards.css'; // CSS import

const ProfileCards = () => {
  const profiles = [
    {
      name: "John Diode",
      ip: "125.125.254.1",
      device: "Laptop",
      connection: "25 Department",
      session: "9:15 hrs",
      team: "Developers",
      restrictions: 12,
      img: "https://via.placeholder.com/150",
    },
    {
      name: "Mitali D'Souza",
      ip: "125.125.265.1",
      device: "Laptop",
      connection: "25 Department",
      session: "9:15 hrs",
      team: "Developers",
      restrictions: 12,
      img: "https://via.placeholder.com/150",
    },
    {
      name: "Alliana Captain",
      ip: "125.225.254.1",
      device: "Computer",
      connection: "21-Designer",
      session: "9:15 hrs",
      team: "Developers",
      restrictions: 12,
      img: "https://via.placeholder.com/150",
    },
    {
      name: "Dr. Batista",
      ip: "125.125.254.1",
      device: "Remote PC",
      connection: "HR Team",
      session: "9:15 hrs",
      team: "Developers",
      restrictions: 12,
      img: "https://via.placeholder.com/150",
    },
  ];

  return (
    <div className="profile-container position-relative">
      <div className="container my-4">
        <div className="row g-3">
          {profiles.map((profile, index) => (
            <div key={index} className="col-12 col-md-6 col-lg-3">
              <div className="card profile-card shadow-sm h-100 text-center">
                <div className="card-body">
                  <h6>{profile.team}</h6>
                  <p className="small">{profile.restrictions} Restrictions</p>
                  <img
                    src={profile.img}
                    alt={profile.name}
                    className="rounded-circle mb-3"
                    width="80"
                    height="80"
                  />
                  <h5 className="mb-0">{profile.name}</h5>
                  <small>{profile.ip}</small>
                  <p className="mt-2">
                    <i className="bi bi-laptop"></i> {profile.device}
                  </p>
                </div>
                <div className="card-footer d-flex justify-content-between small">
                  <span>
                    <i className="bi bi-wifi"></i> {profile.connection}
                  </span>
                  <span>
                    <i className="bi bi-clock"></i> {profile.session}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProfileCards;
