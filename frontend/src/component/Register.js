import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Footer from "./Footer";

const Register = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    id: Date.now(),
    name: "",
    fullName: "",
    email: "",       // added email
    mobile: "",
    state: "",
    city: "",
    pincode: "",
    password: "",
  });

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.fullName || !formData.email || !formData.mobile || !formData.password) {
      alert("Please fill all required fields!");
      return;
    }
    localStorage.setItem("registeredUser", JSON.stringify(formData));
    alert("Registration successful!");
    navigate("/"); // redirect to home or login
  };

  return (
    <>      {/* Navbar */}
<nav className="navbar navbar-expand-lg navbar-dark bg-dark sticky-top px-3">
  <a className="navbar-brand fw-bold" href="/home">MySite</a>
 <div className="d-lg-none d-flex flex-row gap-2 mt-2">
      <a href="/" className="btn btn-outline-light ">Sign In</a>
      <a href="/register" className="btn btn-warning text-dark ">Sign Up</a>
    </div>

 
</nav>
    <div className="d-flex flex-column min-vh-100" style={{ background: "linear-gradient(315deg, rgb(202 155 70), rgb(212 108 70))" }}>
  

      <div className="container flex-grow-1 py-4">
  <h2 className="text-white mb-4">Register</h2>
  <form onSubmit={handleSubmit}>
    <div className="row g-3">
      {["name","fullName","email","mobile","state","city","pincode"].map((field, index) => (
        <div className="col-12 col-md-6" key={field}>
          <label className="form-label text-white">{field.replace(/([A-Z])/g," $1")}</label>
          <input
            type={field === "email" ? "email" : "text"}
            className="form-control"
            value={formData[field]}
            onChange={e => handleChange(field, e.target.value)}
          />
        </div>
      ))}

      <div className="col-12 col-md-6">
        <label className="form-label text-white">Password</label>
        <input 
          type="password" 
          className="form-control" 
          value={formData.password} 
          onChange={e => handleChange("password", e.target.value)} 
        />
      </div>

      <div className="col-12 mt-3 d-grid">
        <button type="submit" className="btn btn-success">Register</button>
      </div>
    </div>
  </form>
</div>


    
    </div>
  </>);
};

export default Register;
