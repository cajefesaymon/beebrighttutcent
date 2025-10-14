import { useNavigate } from "react-router-dom";
import { useState } from "react";
import "./Login.css";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    if (email && password) {
      alert("Login successful!");
      navigate("/home");
    } else {
      alert("Please fill in all fields!");
    }
  };

  return (
    <div className="login-wrapper">
      <div className="login-card">
        <div className="logo-container">
          <img src="/logo.jpg" alt="BeeBright Logo" className="logo" />
        </div>

        <div className="button-group">
          <button className="active">Login</button>
          <button onClick={() => navigate("/signup")}>Signup</button>
        </div>

        <div className="input-group">
          <label>Email</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="input-group">
          <label>Password</label>
          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button className="login-btn" onClick={handleLogin}>
          Log In
        </button>

        <p className="signup-text">
          Don’t have an account?{" "}
          <a href="#" onClick={() => navigate("/signup")}>
            Sign Up
          </a>
        </p>
      </div>
    </div>
  );
}

export default Login;
