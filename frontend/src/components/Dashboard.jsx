import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../style.css";

export default function Dashboard() {

  // State to store assessment history
  const [history, setHistory] = useState([]);

  // React Router hook used to navigate between pages
  const navigate = useNavigate();

  // Runs once when the component loads
  useEffect(() => {
    fetchHistory();
  }, []);

  // Function to fetch user's dosha assessment history from backend
  const fetchHistory = async () => {

    // Get authentication token stored after login
    const token = localStorage.getItem("token");

    try {

      // Send request to backend API with authorization header
      const res = await axios.get("http://localhost:5000/api/dosha", {
        headers: { Authorization: `Bearer ${token}` }
      });

      // Store response data in state
      setHistory(res.data);

    } catch (err) {

      // Log error if API request fails
      console.error(err);

    }
  };

  // Function to assign different CSS classes based on dosha result
  const getDoshaClass = (dosha) => {
    if (dosha === "Vata") return "vata-card";
    if (dosha === "Pitta") return "pitta-card";
    if (dosha === "Kapha") return "kapha-card";
    return "";
  };

  return (
    <div className="dashboard-page">

      {/* Navigation bar */}
      <div className="home-navbar">

        {/* Application logo and brand name */}
        <div className="brand-mini">
          <div className="logo-circle">
            <img src="/images/logo.jpeg" alt="Ayur Logo" className="logo-img" />
          </div>
          AyurSage
        </div>

        {/* Back button to return to Home page */}
        <button
          className="logout-pill"
          style={{
            position: "fixed",
            top: "90px",
            right: "110px",
            zIndex: 1000
          }}
          onClick={() => navigate("/home")}
        >
          ← Back
        </button>

      </div>

      {/* Page title */}
      <h1 className="dashboard-title">Your Wellness Dashboard</h1>

      {/* If no assessment history exists */}
      {history.length === 0 ? (
        <p className="empty-text">No assessments yet</p>
      ) : (

        /* Grid layout displaying all previous assessments */
        <div className="dashboard-grid">

          {history.map((r, index) => (

            <div
              key={index}
              className={`dashboard-card ${getDoshaClass(r.result)}`}
            >

              {/* Card header showing dosha type and date */}
              <div className="card-header">
                <h3>{r.result}</h3>
                <span>{new Date(r.date).toLocaleDateString()}</span>
              </div>

              {/* Badge showing dosha with label */}
              <div className="dosha-badge">
                {r.result === "Vata" && "Vata"}
                {r.result === "Pitta" && "Pitta"}
                {r.result === "Kapha" && "Kapha"}
              </div>

              {/* Card body displaying user form details */}
              <div className="card-body">

                <p><b>Age:</b> {r.form?.age}</p>
                <p><b>Gender:</b> {r.form?.gender}</p>
                <p><b>Diet:</b> {r.form?.diet}</p>
                <p><b>Season:</b> {r.form?.season}</p>
                <p><b>Sleep:</b> {r.form?.sleep}</p>
                <p><b>Stress:</b> {r.form?.stress}</p>

                {/* Show symptoms if available in form or details */}
                <p>
                  <b>Symptoms:</b>{" "}
                  {r.form?.symptoms || r.details?.symptoms || "Not provided"}
                </p>

              </div>

            </div>

          ))}

        </div>
      )}

    </div>
  );
}