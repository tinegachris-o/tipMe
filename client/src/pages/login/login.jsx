// src/pages/login/login.jsx
import { useEffect, useState } from "react";
import { toast, ToastContainer } from "react-toastify";
import { useNavigate, useSearchParams, Link } from "react-router-dom";
import apiRequest from "../../../utilis/axios";
import "./login.css";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  // RESET FLOW

  // Default login form
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await apiRequest.post("/auth/login", {
        email,
        password,
      });
      // toast.success(`Welcome ${worker?.firstName || "user"}`);

      navigate("/");
    } catch (error) {
      console.error("error in signing  user ", error);
      const msg = err.response?.data?.message || "Login failed.";
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="login-container">
      <div className="logo-section">
        <h1 className="logo-text">
          A<span>SA</span>NTE
        </h1>
        <p className="tagline">Tipping motivates service providers</p>
      </div>

      <form onSubmit={handleSubmit} className="form-box">
        <h2>Welcome</h2>
        <div className="input-wrapper">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div className="input-wrapper" style={{ position: "relative" }}>
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <span
            className="toggle-eye"
            onClick={() => setShowPassword(!showPassword)}
            style={{
              cursor: "pointer",
              position: "absolute",
              right: 12,
              top: 10,
            }}
          >
            👁️
          </span>
        </div>
        <button type="submit" disabled={!email || !password || loading}>
          {loading ? "Signing in..." : "Sign In"}
        </button>
      </form>

      <ToastContainer position="top-right" autoClose={3000} />
    </div>
  );
};

export default Login;
