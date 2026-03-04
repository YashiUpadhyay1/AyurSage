import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import "../style.css";

export default function Home() {

  // Hook used for navigating between different routes/pages
  const navigate = useNavigate();

  // Function to log out the user by removing the token
  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  // Text used for typewriter animation on the homepage
  const fullTitle = "Balance Your Wellness";
  const fullSub =
    "Begin your personalized Ayurvedic journey based on Dosha & Prakriti insights.";

  // State variables to store animated title and subtitle text
  const [titleText, setTitleText] = useState("");
  const [subText, setSubText] = useState("");

  // Effect to animate the main title using a typewriter effect
  useEffect(() => {
    let i = 0;

    const titleInterval = setInterval(() => {
      setTitleText(fullTitle.slice(0, i + 1));
      i++;

      // Stop animation when full title is displayed
      if (i === fullTitle.length) clearInterval(titleInterval);

    }, 40);

    // Cleanup function to clear interval when component unmounts
    return () => clearInterval(titleInterval);
  }, []);

  // Effect to animate the subtitle text
  useEffect(() => {
    let j = 0;

    const subInterval = setInterval(() => {
      setSubText(fullSub.slice(0, j + 1));
      j++;

      // Stop animation when full subtitle is displayed
      if (j === fullSub.length) clearInterval(subInterval);

    }, 20);

    // Cleanup interval on component unmount
    return () => clearInterval(subInterval);
  }, []);

  return (
    <div className="home-container">

      {/* Navigation bar */}
      <div className="home-navbar">

        {/* Application logo and brand name */}
        <div className="brand-mini">
          <div className="logo-circle">
            <img src="/images/logo.jpeg" alt="Ayur Logo" className="logo-img" />
          </div>
          AyurSage
        </div>

        {/* Navigation menu buttons */}
        <div className="nav-menu">

          {/* Current page indicator */}
          <button className="nav-pill active">Home</button>

          {/* Navigate to dashboard page */}
          <button
            className="nav-pill"
            onClick={() => navigate("/dashboard")}
          >
            Dashboard
          </button>

          {/* Navigate to consultation history */}
          <button
            className="nav-pill"
            onClick={() => navigate("/my-consultations")}
          >
            My Consultations
          </button>

        </div>

        {/* Sign out button */}
        <button className="logout-pill" onClick={handleLogout}>
          Sign Out
        </button>

      </div>

      {/* Animated page title */}
      <h1 className="home-title">{titleText}</h1>

      {/* Animated subtitle */}
      <p className="home-sub">{subText}</p>

      {/* Feature section containing main application actions */}
      <div className="features-row">

        {/* Dosha prediction feature */}
        <div className="feature-box">
          <div className="card-icon">🌀</div>

          <h3>Predict Dosha</h3>

          <p>
            Discover your current dosha imbalance based on symptoms & lifestyle.
          </p>

          <button
            className="cta-link"
            onClick={() => navigate("/predict-dosha")}
          >
            Start Assessment
          </button>
        </div>

        {/* Prakriti prediction feature */}
        <div className="feature-box">
          <div className="card-icon">🌱</div>

          <h3>Predict Prakriti</h3>

          <p>
            Understand your natural body constitution (Vata • Pitta • Kapha).
          </p>

          <button
            className="cta-link"
            onClick={() => navigate("/predict-prakriti")}
          >
            Start Assessment ✨
          </button>
        </div>

        {/* Consultation booking feature */}
        <div className="feature-box">
          <div className="card-icon">👩‍⚕️</div>

          <h3>Book Consultation ✨</h3>

          <p>
            Speak with expert Ayurvedic practitioners for personalized healing.
          </p>

          <button
            className="cta-link"
            onClick={() => navigate("/consultation")}
          >
            View Practitioners ✨
          </button>
        </div>

      </div>
    </div>
  );
}