import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Footer from "./Footer";

const RegisterAndDetail = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [userId, setUserId] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);

  const [formData, setFormData] = useState({
    full_name: "",
    username: "",
    email: "",
    password: "",
    mobile: "",
    user_state: "",
    city: "",
    pincode: "",
    gender: "",
    marital_status: "",
    age: "",
    height: "",
    weight: "",
    color: "",
    diet: "",
    disability: "",
    blood_group: "",
    education: "",
    education_detail: "",
    profession: "",
    occupation: "",
    occupation_detail: "",
    income: "",
    father_name: "",
    father_occupation: "",
    mother_name: "",
    mother_occupation: "",
    married_brothers: "",
    unmarried_brothers: "",
    married_sisters: "",
    unmarried_sisters: "",
    maternal_uncle_name: "",
    maternal_uncle_gotra: "",
    gotra: "",
    subcaste: "",
    mother_tongue: "",
    dob: "",
    tob: "",
    pob: "",
    zodiac: "",
    manglik: "",
    nakshatra: "",
    house: "",
    car: "",
    profile_created_by: "",
    country: "",
    town: "",
    whatsapp: "",
    father_contact: "",
    email_contact: "",
    present_address: "",
    permanent_address: "",
    image: null,
  });

  const handleChange = (field, value) =>
    setFormData((prev) => ({ ...prev, [field]: value }));

  // ✅ Handle image upload + preview
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData((prev) => ({ ...prev, image: file }));
      setImagePreview(URL.createObjectURL(file)); // for preview
    }
  };

  // ✅ Save to backend (using FormData)
  const saveToDatabase = async (dataToSave) => {
    try {
      const form = new FormData();
      for (const key in dataToSave) {
        if (dataToSave[key] !== null && dataToSave[key] !== undefined) {
          form.append(key, dataToSave[key]);
        }
      }

      const res = await fetch("http://localhost:5000/register-step", {
        method: "POST",
        body: form, // 👈 No JSON stringify needed
      });

      const data = await res.json();
      if (data.success) {
        setUserId(data.id);
        console.log("✅ Saved Successfully | ID:", data.id);
      } else {
        alert("❌ Error saving data. Please try again!");
      }
    } catch (err) {
      console.error("❌ Server error:", err);
      alert("Server not responding!");
    }
  };

  const handleNext = async (e) => {
    e.preventDefault();

    const dataToSave = { ...formData };
    if (userId) dataToSave.id = userId; // For update on next steps

    await saveToDatabase(dataToSave);

    alert(`✅ Step ${step} completed successfully!`);

    if (step < 4) setStep(step + 1);
    else {
      alert("🎉 Registration Completed Successfully!");
      navigate("/home");
    }
  };

  const handleBack = () => setStep((prev) => prev - 1);

  const handleSkip = () => {
    alert(`⏭️ Step ${step} skipped.`);
    if (step < 4) setStep(step + 1);
    else navigate("/home");
  };

  const progressPercent = Math.round((step / 4) * 100);

  const stepFields = {
    1: [
      "full_name",
      "username",
      "email",
      "password",
      "mobile",
      "gender",
      "marital_status",
      "age",
      "height",
      "weight",
      "color",
      "diet",
      "disability",
      "blood_group",
      "profile_created_by",
      "country",
      "user_state",
      "city",
      "town",
      "pincode",
    ],
    2: [
      "education",
      "education_detail",
      "profession",
      "occupation",
      "occupation_detail",
      "income",
    ],
    3: [
      "father_name",
      "father_occupation",
      "mother_name",
      "mother_occupation",
      "married_brothers",
      "unmarried_brothers",
      "married_sisters",
      "unmarried_sisters",
      "maternal_uncle_name",
      "maternal_uncle_gotra",
      "house",
      "car",
    ],
    4: [
      "gotra",
      "subcaste",
      "mother_tongue",
      "dob",
      "tob",
      "pob",
      "zodiac",
      "manglik",
      "nakshatra",
      "whatsapp",
      "father_contact",
      "email_contact",
      "present_address",
      "permanent_address",
    ],
  };

  const renderFields = (fields) =>
    fields.map((f) => (
      <div className="col-md-6 mb-3" key={f}>
        <label className="form-label text-capitalize">
          {f.replace(/_/g, " ")}
        </label>
        <input
          className="form-control"
          type={f.includes("password") ? "password" : "text"}
          value={formData[f]}
          onChange={(e) => handleChange(f, e.target.value)}
          placeholder={`Enter ${f.replace(/_/g, " ")}`}
        />
      </div>
    ));

  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark sticky-top px-3 shadow">
        <a className="navbar-brand fw-bold text-warning" href="/home">
          MySite
        </a>
      </nav>

      <div className="container py-4" style={{ minHeight: "100vh" }}>
        <div className="mb-4">
          <div className="progress">
            <div
              className="progress-bar bg-success"
              role="progressbar"
              style={{ width: `${progressPercent}%` }}
            >
              {progressPercent}%
            </div>
          </div>
        </div>

        <div className="bg-light rounded shadow p-4">
          <h3 className="mb-3">
            Step {step}:{" "}
            {step === 1
              ? "Personal Details"
              : step === 2
              ? "Professional Info"
              : step === 3
              ? "Family Info"
              : "Horoscope & Contact Info"}
          </h3>

          {/* ✅ Profile Image Upload Section */}
          <div className="mb-4 text-center">
            <label className="form-label fw-bold">Profile Picture</label>
            <div className="d-flex flex-column align-items-center">
              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="form-control mb-2"
                style={{ maxWidth: "300px" }}
              />
              {imagePreview && (
                <img
                  src={imagePreview}
                  alt="Preview"
                  className="rounded-circle shadow"
                  style={{
                    width: "120px",
                    height: "120px",
                    objectFit: "cover",
                  }}
                />
              )}
            </div>
          </div>

          <form onSubmit={handleNext}>
            <div className="row">{renderFields(stepFields[step])}</div>

            <div className="mt-3 d-flex justify-content-between">
              {step > 1 ? (
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={handleBack}
                >
                  ← Back
                </button>
              ) : (
                <div></div>
              )}

              <div className="d-flex gap-2">
                <button
                  type="button"
                  className="btn btn-outline-warning"
                  onClick={handleSkip}
                >
                  Skip →
                </button>
                <button type="submit" className="btn btn-success">
                  {step === 4 ? "Finish ✔" : "Next →"}
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default RegisterAndDetail;
