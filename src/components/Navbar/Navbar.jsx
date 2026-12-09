import { useState } from "react";
import { FaTooth } from "react-icons/fa";
import { HiMenuAlt3, HiX } from "react-icons/hi";
// Link React Router ka component hai.
// Ye page reload kiye baghair navigation karta hai.
import { Link } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="container nav-wrapper">
        {/* Logo */}
        <a href="#" className="logo">
          <FaTooth className="logo-icon" />
          <div>
            <h2>SmileCare</h2>
            <span>Dental Clinic</span>
          </div>
        </a>

        {/* Desktop Menu */}
        <nav className={`nav-links ${menuOpen ? "active" : ""}`}>
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/services">Services</Link>
          <Link to="/doctors">Doctors</Link>
          <Link to="/contact">Contact</Link>
          <button className="appointment-btn mobile-btn">
            Book Appointment
          </button>
        </nav>

        {/* Desktop Button */}
        <button className="appointment-btn desktop-btn">
          Book Appointment
        </button>

        {/* Mobile Menu Button */}
        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <HiX /> : <HiMenuAlt3 />}
        </button>
      </div>
    </header>
  );
};

export default Navbar;
