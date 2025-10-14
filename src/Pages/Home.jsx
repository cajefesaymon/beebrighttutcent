import React from "react";
import "./Home.css";

function Home() {
  return (
    <div className="home-container">
      {/* Navbar */}
      <nav className="navbar">
        <div className="navbar-left">
          <img src="/logo.jpg" alt="BeeBright Logo" className="navbar-logo" />
          <h1 className="navbar-title">BeeBright Tutorial Center</h1>
        </div>

        <div className="navbar-links">
          <a href="#">Services</a>
          <a href="#">Why Us</a>
          <a href="#">Testimonials</a>
          <a href="#">Contact</a>
        </div>

        <div className="navbar-buttons">
          <button className="login-btn">Login / Register</button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <h1>Welcome to our learning hive!</h1>
        <h3>Student-loved, parent-approved</h3>
        <p>
          Welcome to Dagupan City's premier destination for one-on-one academic
          tutorial and toddlers playgroup! We are not just a learning hive, we
          are a family!
        </p>
        <button className="get-started-btn">Get Started Today</button>
      </section>
    </div>
  );
}

export default Home;
