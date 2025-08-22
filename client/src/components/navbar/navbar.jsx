import { Link } from "react-router-dom";
import "./navbar.css";
import tip from "../../assets/tip.png";

const Navbar = () => {
  return (
    <nav className="navbar">
      <Link to="/" className="logo-link">
        <img src={tip} alt="TipMEKE Logo" className="logo" />
      </Link>

      <p className="tagline">Tipping motivates service providers 💸</p>

      {/* HIDDEN TOGGLE */}
      <input type="checkbox" id="nav-toggle" className="nav-toggle" />
      <label htmlFor="nav-toggle" className="hamburger">
        &#9776;
      </label>

      {/* NAV LINKS */}
      <div className="nav-links">
        <Link className="l" to="/login">
          Login
        </Link>
        <Link className="r" to="/register">
          Register
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
