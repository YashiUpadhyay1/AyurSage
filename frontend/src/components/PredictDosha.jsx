import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "../style.css";

// Component used to collect user information and predict their Ayurvedic dosha
export default function PredictDosha() {

  // Hook used to navigate between routes
  const navigate = useNavigate();

  // State to control which step of the form is currently active
  const [step, setStep] = useState(1);

  // State to store all user input values
  const [form, setForm] = useState({
    age: "",
    gender: "",
    diet: "",
    season: "",
    sleep: "",
    stress: "",
    symptoms: ""
  });

  // Move to the next step of the assessment form
  const nextStep = () => setStep((prev) => prev + 1);

  // Move back to the previous step
  const prevStep = () => setStep((prev) => prev - 1);

  // Function to detect dosha based on simple rule logic and save result to backend
  const handleSubmit = async () => {

    // Default dosha state
    let detectedDosha = "Balanced";

    // Simple rule-based logic for dosha prediction
    if (form.sleep === "Poor") detectedDosha = "Vata";
    if (form.stress === "High") detectedDosha = "Pitta";
    if (form.diet === "Non-Vegetarian" && form.season === "Winter") detectedDosha = "Kapha";

    // Retrieve authentication token
    const token = localStorage.getItem("token");

    try {

      // Send dosha result and user details to backend API
      await axios.post(
        "http://localhost:5000/api/dosha",
        { result: detectedDosha, details: form },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      // Navigate to result page and pass result data
      navigate("/result", {
        state: { result: detectedDosha, details: form }
      });

    } catch (err) {

      // Show error if saving assessment fails
      console.error(err);
      alert("Failed to save assessment");

    }
  };

  return (
    <div className="home-container predict-container">

      {/* Navigation bar */}
      <div className="home-navbar">

        {/* Application logo and brand name */}
        <div className="brand-mini">
          <div className="logo-circle">
            <img src="/images/logo.jpeg" alt="Ayur Logo" className="logo-img" />
          </div>
          AyurSage
        </div>

        {/* Navigation menu */}
        <div className="nav-menu">

          {/* Current active page */}
          <button className="nav-pill active">Predict Dosha</button>

          {/* Navigate to dashboard */}
          <button
            className="nav-pill"
            onClick={() => navigate("/dashboard")}
          >
            Dashboard
          </button>

        </div>

        {/* Back button to return to home */}
        <button
          className="logout-pill"
          onClick={() => navigate("/home")}
        >
          ← Back
        </button>

      </div>

      {/* Page title */}
      <h1 className="home-title">Dosha Assessment</h1>

      {/* Page subtitle */}
      <p className="home-sub">
        Complete this 3-step assessment to discover your Ayurvedic body type.
      </p>

      {/* Step indicator showing current progress */}
      <div className="step-container">
        {[1, 2, 3].map((num) => (
          <div
            key={num}
            className={`step ${step === num ? "active" : ""}`}
            onClick={() => setStep(num)}
          >
            {num}
          </div>
        ))}
      </div>

      {/* Assessment form container */}
      <div className="assessment-center">
        <div className="assessment-card">

          {/* Step 1: Personal Information */}
          {step === 1 && (
            <>
              <h3 className="form-title">Personal Information</h3>

              <label>Age</label>
              <input
                type="number"
                placeholder="Enter your age"
                value={form.age}
                onChange={(e) => setForm({ ...form, age: e.target.value })}
              />

              <label>Gender</label>
              <div className="choice-group">
                {["Male", "Female", "Other"].map((g) => (
                  <div
                    key={g}
                    className={`choice-btn ${form.gender === g ? "selected" : ""}`}
                    onClick={() => setForm({ ...form, gender: g })}
                  >
                    {g}
                  </div>
                ))}
              </div>

              <button className="next-btn" onClick={nextStep}>
                Next →
              </button>
            </>
          )}

          {/* Step 2: Lifestyle Information */}
          {step === 2 && (
            <>
              <h3 className="form-title">Lifestyle Habits</h3>

              <label>Diet Type</label>
              <select
                value={form.diet}
                onChange={(e) => setForm({ ...form, diet: e.target.value })}
              >
                <option value="">Select diet pattern</option>
                <option value="Vegetarian">Vegetarian</option>
                <option value="Non-Vegetarian">Non-Vegetarian</option>
                <option value="Vegan">Vegan</option>
              </select>

              <label>Season</label>
              <select
                value={form.season}
                onChange={(e) => setForm({ ...form, season: e.target.value })}
              >
                <option value="">Select season</option>
                <option value="Spring">Spring</option>
                <option value="Summer">Summer</option>
                <option value="Monsoon">Monsoon</option>
                <option value="Autumn">Autumn</option>
                <option value="Winter">Winter</option>
              </select>

              <label>Sleep Quality</label>
              <select
                value={form.sleep}
                onChange={(e) => setForm({ ...form, sleep: e.target.value })}
              >
                <option value="">Select sleep quality</option>
                <option value="Good">Good</option>
                <option value="Average">Average</option>
                <option value="Poor">Poor</option>
              </select>

              <label>Stress Level</label>
              <select
                value={form.stress}
                onChange={(e) => setForm({ ...form, stress: e.target.value })}
              >
                <option value="">Select stress level</option>
                <option value="Low">Low</option>
                <option value="Moderate">Moderate</option>
                <option value="High">High</option>
              </select>

              <div className="button-row">
                <button className="back-btn" onClick={prevStep}>
                  ← Back
                </button>
                <button className="next-btn" onClick={nextStep}>
                  Next →
                </button>
              </div>
            </>
          )}

          {/* Step 3: Symptoms Information */}
          {step === 3 && (
            <>
              <h3 className="form-title">Current Symptoms</h3>

              <textarea
                placeholder="Describe your current symptoms..."
                value={form.symptoms}
                onChange={(e) =>
                  setForm({ ...form, symptoms: e.target.value })
                }
              ></textarea>

              <div className="button-row">
                <button className="back-btn" onClick={prevStep}>
                  ← Back
                </button>
                <button className="next-btn" onClick={handleSubmit}>
                  Submit
                </button>
              </div>
            </>
          )}

        </div>
      </div>
    </div>
  );
}