import "./register.css";
import { useState } from "react";
import { Link } from "react-router-dom";
import apiRequest from "../../../utilis/axios";
import { toast, ToastContainer } from "react-toastify"; // ✅ this is what you need
import { useNavigate } from "react-router-dom";

import "react-toastify/dist/ReactToastify.css";

const Register = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    password: "",
    idNumber: "",
    termsAccepted: false,
  });
  console.log("this is fromData", formData);
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await apiRequest.post("/auth/register", formData);
      console.log("this is red from register", res);
      const { worker } = res.data;
      toast.success(`${worker.firstName}, registration successful 🎉`);

      
      setTimeout(() => {
        navigate("/");
      }, 2000);
    } catch (err) {
      console.error("error registering worker", err);
      toast.error(err.response?.data?.message || err);
    }
  };

  return (
    <div className="register-container">
      <form onSubmit={handleSubmit} className="register-form">
        <h2>Create Your Account</h2>

        <div className="form-group">
          <label>First Name</label>
          <input
            type="text"
            style={{ color: "greenyellow" }}
            name="firstName"
            value={formData.firstName}
            onChange={handleChange}
            required
            placeholder="John"
          />
        </div>

        <div className="form-group">
          <label>Last Name</label>
          <input
            type="text"
            style={{ color: "greenyellow" }}
            name="lastName"
            value={formData.lastName}
            onChange={handleChange}
            required
            placeholder="Doe"
          />
        </div>

        <div className="form-group">
          <label>Phone Number</label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            required
            placeholder="2547..."
            style={{ color: "greenyellow" }}
          />
        </div>

        <div className="form-group">
          <label>Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            placeholder="you@example.com"
            style={{ color: "greenyellow" }}
          />
        </div>

        <div className="form-group">
          <label>Password</label>
          <input
            type="password"
            name="password"
            style={{ color: "greenyellow" }}
            value={formData.password}
            onChange={handleChange}
            required
            placeholder="********"
          />
        </div>
        <div className="form-group">
          <label>idNumber</label>
          <input
            type="idNumber"
            name="idNumber"
            style={{ color: "greenyellow" }}
            value={formData.idNumber}
            onChange={handleChange}
            required
            placeholder=""
          />
        </div>

        <div className="form-group checkbox-group">
          <input
            type="checkbox"
            style={{ color: "greenyellow" }}
            name="termsAccepted"
            checked={formData.termsAccepted}
            onChange={handleChange}
            required
          />
          <label>
            I agree to the {"  "}
            <Link to="/terms" target="_blank" rel="noopener noreferrer">
              Terms & Conditions
            </Link>
          </label>
        </div>

        <Link to={"/login"} className="login">
          already have account ?login
        </Link>
        <Link to={"/"} className="home">
          home
        </Link>

        <button type="submit">Register</button>
      </form>
      <ToastContainer position="top-right" autoClose={3000} />
    </div>
  );
};

export default Register;
