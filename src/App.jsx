import React from "react";
import { Routes, Route, NavLink, useNavigate, useLocation } from "react-router-dom";
import Dashboard from "./Pages/Dashboard.jsx";
import Home from "./Pages/Home.jsx";
import Login from "./Pages/Login.jsx"; // ✅ add this

export default function App() {
  const location = useLocation();
  const showPublicTopNav = location.pathname === "/"; // keep: only show on Home

  return (
    <>
      {showPublicTopNav && <TopNav />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />       {/* ✅ add this */}
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </>
  );
}

function TopNav() {
  const navigate = useNavigate();
  return (
    <header className="topbar">
      <div className="container nav-inner">
        <div className="brand" onClick={() => navigate("/")}>
          <div className="logo">🐝</div>
          <span className="brand-text">BeeBright Tutorial Center</span>
        </div>

        <nav className="main-nav">
          <NavLink to="/" className="navlink">Services</NavLink>
          <a href="#why" className="navlink">Why Us</a>
          <a href="#testimonials" className="navlink">Testimonials</a>
          <a href="#contact" className="navlink">Contact</a>

          {/* ✅ change this to go to /login, not /dashboard */}
          <button className="btn-outline" onClick={() => navigate("/login")}>
            Login / Register
          </button>
        </nav>
      </div>
    </header>
  );
}
