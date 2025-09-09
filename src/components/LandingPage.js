import React from "react";
import { useNavigate } from "react-router-dom";
import "./LandingPage.css";

const LandingPage = () => {
  const navigate = useNavigate();

  const backgroundStyle = {
    backgroundImage: `url("landing-mangrove.jpg")`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    minHeight: "100vh",
    
  };

  return (
    <div className="landing-container" style={backgroundStyle}>
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-text">
          <h1>Blockchain-based Blue Carbon Registry</h1>
          <p>
            A transparent and secure MRV system for protecting the
            <strong> Sundarbans Mangrove Forest</strong>.
          </p>
          <button onClick={() => navigate("/upload")}>Get Started</button>
        </div>
        <div className="hero-image">
          <img
            src="sundarbans.jpg"
            alt="Mangrove Forest"
          />
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
