import { useState } from "react";
import { FaTooth } from "react-icons/fa";
import { HiMenuAlt3, HiX } from "react-icons/hi";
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
          <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
          <a href="#services" onClick={() => setMenuOpen(false)}>Services</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>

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