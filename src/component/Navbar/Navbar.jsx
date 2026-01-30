import React from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";
import NirmalbangLogo from "../../assets/Images/nirmalbanglogo.jpeg";

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-left">
        <img
          src={NirmalbangLogo}
          alt="Nirmal Bang Logo"
          className="logo"
        />
      </div>

      <div className="navbar-right">
        <ul className="nav-links">
          <li><Link to="/home">HOME</Link></li>
          <li><Link to="/market">MARKET</Link></li>
          <li><Link to="/opportunities">OPPORTUNITIES</Link></li>
          <li><Link to="/platform">PLATFORM</Link></li>
        </ul>

        <span className="start-text">How to start</span>
        <button className="login-btn">LOGIN</button>
      </div>
    </nav>
  );
};

export default Navbar;
