import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Logo from "./Logo";
import DynamicCalendarIcon from "./DynamicCalendarIcon";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const toggleMenu = () => setIsOpen((prev) => !prev);
  const closeMenu = () => setIsOpen(false);

  return (
    <header className="navbar-wrapper">
      {/* Top Emergency & Info Bar */}
      <div className="navbar-topbar">
        <div className="topbar-container">
          <div className="topbar-left">
            <span className="emergency-badge">🚨 24/7 Emergency: <strong>108 / +91 98765 43210</strong></span>
            <span className="topbar-divider">|</span>
            <span className="topbar-item">📍 Central Hospital Complex, Chennai</span>
          </div>
          <div className="topbar-right">
            <span className="topbar-item">⏰ OPD: Mon – Sat (8:00 AM – 8:00 PM)</span>
          </div>
        </div>
      </div>

      {/* Main Glassmorphic Navigation */}
      <nav className="navbar">
        <div className="navbar-brand">
          <Link to="/" className="logo-link" onClick={closeMenu}>
            <Logo />
          </Link>
          <button
            className="mobile-menu-btn"
            onClick={toggleMenu}
            aria-label="Toggle Navigation"
            aria-expanded={isOpen}
          >
            {isOpen ? "✕" : "☰"}
          </button>
        </div>

        <ul className={`nav-links ${isOpen ? "nav-active" : ""}`}>
          <li>
            <Link to="/" onClick={closeMenu}>
              Home
            </Link>
          </li>
          <li>
            <a href="#services" onClick={closeMenu}>
              Services
            </a>
          </li>
          <li>
            <a href="#departments" onClick={closeMenu}>
              Departments
            </a>
          </li>
          <li>
            <a href="#ai-preview" onClick={closeMenu}>
              AI Assistant
            </a>
          </li>
          <li>
            <a href="#faqs" onClick={closeMenu}>
              FAQs
            </a>
          </li>
          <li className="nav-action-item">
            <Link to="/login" className="nav-btn-login" onClick={closeMenu}>
              Login
            </Link>
          </li>
          <li className="nav-action-item">
            <Link to="/register" className="nav-btn-register" onClick={closeMenu}>
              Register
            </Link>
          </li>
          <li className="nav-action-item">
            <button
              onClick={() => {
                closeMenu();
                navigate("/appointment");
              }}
              className="nav-btn-book"
            >
              <DynamicCalendarIcon size={18} />
              <span>Book Appointment</span>
            </button>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default Navbar;