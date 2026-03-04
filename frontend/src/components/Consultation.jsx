import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "../style.css";

export default function Consultation() {

  // React Router hook used for navigation between pages
  const navigate = useNavigate();

  // List of available Ayurvedic practitioners
  const practitioners = [
    { id: 1, name: "Dr. Meera Sharma", specialty: "Ayurvedic Physician", experience: "10+ years" },
    { id: 2, name: "Dr. Arjun Ravi", specialty: "Panchakarma Expert", experience: "8+ years" },
    { id: 3, name: "Dr. Kavya Singhal", specialty: "Holistic Wellness & Diet", experience: "5+ years" }
  ];

  // Stores the doctor selected by the user
  const [selectedDoctor, setSelectedDoctor] = useState(null);

  // Stores appointment form data
  const [appointment, setAppointment] = useState({
    name: "",
    age: "",
    concern: "",
    date: "",
    time: ""
  });

  // Function to submit appointment booking
  const handleSubmit = async () => {

    // Check if any field is empty before submitting
    if (!appointment.name || !appointment.age || !appointment.concern || !appointment.date || !appointment.time) {
      return alert("Please fill all fields!");
    }

    try {

      // Get authentication token from local storage
      const token = localStorage.getItem("token");

      // Send appointment data to backend API
      await axios.post(
        "http://localhost:5000/api/consultation",
        {
          name: appointment.name,
          age: appointment.age,
          concern: appointment.concern,
          practitioner: selectedDoctor.name,
          date: appointment.date,
          time: appointment.time
        },
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );

      // Show confirmation message after successful booking
      alert(`Appointment booked with ${selectedDoctor.name}`);

      // Redirect user to consultation history page
      navigate("/my-consultations");

    } catch (err) {

      // Log error in console and show failure alert
      console.log("ERROR:", err.response?.data || err.message);
      alert("Failed to book consultation");

    }
  };

  return (
    <div className="home-container">

      {/* Top navigation bar */}
      <div className="home-navbar">

        {/* Brand logo and title */}
        <div className="brand-mini">
          <div className="logo-circle">
            <img src="/images/logo.jpeg" alt="Ayur Logo" className="logo-img" />
          </div>
          AyurSage
        </div>

        {/* Back button to return to Home page */}
        <button className="logout-pill" onClick={() => navigate("/Home")}>
          ← Back
        </button>
      </div>

      {/* Page title */}
      <h1 className="home-title">Book Consultation</h1>

      {/* Doctor selection screen (shown before selecting a doctor) */}
      {!selectedDoctor && (
        <div className="assessment-center">
          <div className="assessment-card">

            <h3>Select Practitioner</h3>

            {/* Display all available doctors */}
            {practitioners.map((doc) => (
              <div
                key={doc.id}
                className="card-lite"
                onClick={() => setSelectedDoctor(doc)}
              >
                <h3>{doc.name}</h3>
                <p>{doc.specialty}</p>
                <small>{doc.experience}</small>
              </div>
            ))}

          </div>
        </div>
      )}

      {/* Appointment form shown after selecting a doctor */}
      {selectedDoctor && (
        <div className="assessment-center">
          <div className="assessment-card">

            <h3>Appointment With {selectedDoctor.name}</h3>

            {/* Patient name input */}
            <input
              placeholder="Name"
              onChange={(e) =>
                setAppointment({ ...appointment, name: e.target.value })
              }
            />

            {/* Patient age input */}
            <input
              placeholder="Age"
              onChange={(e) =>
                setAppointment({ ...appointment, age: e.target.value })
              }
            />

            {/* Health concern input */}
            <textarea
              placeholder="Concern"
              onChange={(e) =>
                setAppointment({ ...appointment, concern: e.target.value })
              }
            />

            {/* Appointment date */}
            <input
              type="date"
              onChange={(e) =>
                setAppointment({ ...appointment, date: e.target.value })
              }
            />

            {/* Appointment time */}
            <input
              type="time"
              onChange={(e) =>
                setAppointment({ ...appointment, time: e.target.value })
              }
            />

            {/* Button to submit appointment */}
            <button className="next-btn" onClick={handleSubmit}>
              Confirm Appointment →
            </button>

          </div>
        </div>
      )}

    </div>
  );
}