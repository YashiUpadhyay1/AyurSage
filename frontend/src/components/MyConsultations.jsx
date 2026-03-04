import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../style.css";

export default function MyConsultations() {

  // State to store consultation data
  const [data, setData] = useState([]);

  // Hook used to navigate between pages
  const navigate = useNavigate();

  // Runs once when component loads to fetch consultations
  useEffect(() => {
    fetchData();
  }, []);

  // Function to fetch consultation records from backend
  const fetchData = async () => {
    try {

      // Get stored authentication token
      const token = localStorage.getItem("token");

      // API request to get user's consultations
      const res = await axios.get("http://localhost:5000/api/consultation", {
        headers: { Authorization: `Bearer ${token}` }
      });

      // Save API response into state
      setData(res.data);

    } catch (err) {

      // Log error if request fails
      console.error(err);

    }
  };

  return (
    <div className="consult-page">

      {/* Navigation bar */}
      <div className="home-navbar">

        {/* Application brand name */}
        <div className="brand-mini">🌿 AyurSage</div>

        {/* Back button to return to Home page */}
        <button
          className="logout-pill"
          style={{
            position: "fixed",
            top: "90px",
            right: "110px",
            zIndex: 1000
          }}
          onClick={() => navigate("/Home")}
        >
          ← Back
        </button>

      </div>

      {/* Page title */}
      <h1 className="consult-title">My Consultations</h1>

      {/* Short description */}
      <p className="consult-sub">
        Track your booked Ayurvedic sessions
      </p>

      {/* Display message if no consultations exist */}
      {data.length === 0 ? (

        <div className="empty-box">

          <h3>No consultations booked yet</h3>

          {/* Button to navigate to consultation booking page */}
          <button
            onClick={() => navigate("/consultation")}
            className="book-btn"
          >
            Book Now →
          </button>

        </div>

      ) : (

        /* Display all consultations in grid layout */
        <div className="consult-grid">

          {data.map((c, i) => (

            <div key={i} className="consult-card">

              {/* Doctor name */}
              <h3 className="doc-name">👨‍⚕️ {c.practitioner}</h3>

              {/* Consultation details */}
              <div className="consult-info">

                <p><span>Name:</span> {c.name}</p>

                <p><span>Age:</span> {c.age}</p>

                <p><span>Concern:</span> {c.concern}</p>

                <p><span>Date:</span> {c.date}</p>

                <p><span>Time:</span> {c.time}</p>

              </div>

              {/* Footer message */}
              <div className="consult-footer">
                Stay healthy, stay balanced
              </div>

            </div>

          ))}

        </div>
      )}

    </div>
  );
}