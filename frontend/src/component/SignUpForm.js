import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { useNavigate } from 'react-router-dom';

const SignUpForm = () => {
const [formData, setFormData] = useState({
    gender: '',
    profileCreatedBy: '',
    firstName: '',
    lastName: '',
    email: '',
    countryCode: '',
    mobileNumber: '',
    dob: '',
    gotra: '',
    country: '',
    state: '',
    city: '',
    password: '',
    termsAccepted: false
  });

  const [error, setError] = useState('');
  const navigate = useNavigate(); // ✅ initialized

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({ ...formData, [name]: type === 'checkbox' ? checked : value });
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  if (!formData.termsAccepted) {
    setError('Please accept the Terms and Conditions');
    return;
  }

  try {
    const response = await fetch('http://localhost:5000/signup', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData),
    });

    const result = await response.json();
    if (response.ok) {
      alert(result.message);
      navigate('/home');
    } else {
      setError(result.message || 'Signup failed');
    }
  } catch (error) {
    setError('Something went wrong');
    console.error(error);
  }
};


  return (
    <div className="container my-5" style={{ maxWidth: '500px' }}>
      <div className="text-center mb-3">
        <img
          src="https://cdn-icons-png.flaticon.com/512/149/149071.png"
          alt="Profile"
          className="rounded-circle"
          width={100}
        />
        <div className="text-danger small mt-1">⚠️ This field is required.</div>
        <div className="fw-bold">Profile Picture *</div>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="row mb-3">
          <div className="col">
            <label className="form-label">Gender *</label>
            <select className="form-select" name="gender" onChange={handleChange} required>
              <option value="">Select</option>
              <option>Male</option>
              <option>Female</option>
            </select>
          </div>
          <div className="col">
            <label className="form-label">Profile Created By *</label>
            <select className="form-select" name="profileCreatedBy" onChange={handleChange} required>
              <option value="">Select</option>
              <option>Self</option>
              <option>Parent</option>
              <option>Sibling</option>
            </select>
          </div>
        </div>

        <div className="row mb-3">
          <div className="col">
            <label className="form-label">First Name *</label>
            <input type="text" className="form-control" name="firstName" onChange={handleChange} required />
          </div>
          <div className="col">
            <label className="form-label">Last Name *</label>
            <input type="text" className="form-control" name="lastName" onChange={handleChange} required />
          </div>
        </div>

        <div className="mb-3">
          <label className="form-label">Email *</label>
          <input type="email" className="form-control" name="email" onChange={handleChange} required />
        </div>

        <div className="row mb-3">
          <div className="col-4">
            <label className="form-label">Country Code *</label>
            <select className="form-select" name="countryCode" onChange={handleChange} required>
              <option value="">+91</option>
              <option>+1</option>
              <option>+44</option>
            </select>
          </div>
          <div className="col-8">
            <label className="form-label">Mobile Number *</label>
            <input type="tel" className="form-control" name="mobileNumber" onChange={handleChange} required />
          </div>
        </div>

        <div className="mb-3">
          <label className="form-label">Date of Birth *</label>
          <input type="date" className="form-control" name="dob" onChange={handleChange} required />
        </div>

        <div className="mb-3">
          <label className="form-label">Gotra *</label>
          <select className="form-select" name="gotra" onChange={handleChange} required>
            <option value="">Select Gotra</option>
            <option>Bharadwaj</option>
            <option>Vashistha</option>
            <option>Kashyap</option>
          </select>
        </div>

        <div className="mb-3">
          <label className="form-label">Country *</label>
          <select className="form-select" name="country" onChange={handleChange} required>
            <option value="">India</option>
            <option>USA</option>
            <option>UK</option>
          </select>
        </div>

        <div className="mb-3">
          <label className="form-label">State *</label>
          <input type="text" className="form-control" name="state" onChange={handleChange} required />
        </div>

        <div className="mb-3">
          <label className="form-label">City *</label>
          <input type="text" className="form-control" name="city" onChange={handleChange} required />
        </div>

        <div className="mb-3">
          <label className="form-label">Password *</label>
          <input type="password" className="form-control" name="password" onChange={handleChange} required />
        </div>

        <div className="form-check mb-3">
          <input className="form-check-input" type="checkbox" name="termsAccepted" onChange={handleChange} />
          <label className="form-check-label">
            I have read & agree to the <a href="#">Terms and Conditions</a>
          </label>
        </div>

        {error && <div className="text-danger mb-2">{error}</div>}

        <div className="d-grid">
          <button type="submit" className="btn btn-pink" style={{ backgroundColor: '#ff7cb9', color: 'white' }}>
            <i className="bi bi-person-plus-fill me-1"></i> Create Account
          </button>
        </div>
      </form>
    </div>
  );
};

export default SignUpForm;
