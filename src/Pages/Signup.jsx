import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Signup.css";

function Signup() {
  const [formData, setFormData] = useState({
    fullname: "",
    email: "",
    role: "",
    password: ""
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
// fake muna tong validation pero gagana na yan
    if (
      formData.fullname &&
      formData.email &&
      formData.role &&
      formData.password
    ) {
      alert("Signup successful!");
      navigate("/home"); 
    } else {
      alert("Please fill in all fields!");
    }
  };

  return (
    <div className="signup-wrapper">
      <div className="signup-card">
        <img src="/logo.jpg" alt="BeeBright Logo" className="logo" />

        <div className="button-group">
          <button onClick={() => navigate("/login")}>Login</button>
          <button className="active">Signup</button>
        </div>

        <form className="signup-form" onSubmit={handleSubmit}>
          <div className="input-group">
            <label>Fullname</label>
            <input
              type="text"
              name="fullname"
              placeholder="Enter your Fullname"
              value={formData.fullname}
              onChange={handleChange}
            />
          </div>

          <div className="input-group">
            <label>Email</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
            />
          </div>

          <div className="input-group">
            <label>Role</label>
            <input
              type="text"
              name="role"
              placeholder="Type your role"
              value={formData.role}
              onChange={handleChange}
            />
          </div>

          <div className="input-group">
            <label>Password</label>
            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
            />
          </div>

          <button className="login-btn" type="submit">
            Sign Up
          </button>
        </form>
      </div>
    </div>
  );
}

export default Signup;
