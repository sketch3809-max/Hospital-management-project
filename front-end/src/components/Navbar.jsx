import { useState } from "react";
import { Link } from "react-router-dom";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen((prev) => !prev);
  const closeMenu = () => setIsOpen(false);

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Link to="/" className="logo" onClick={closeMenu}>
          🏥 Hospital AI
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
          <a href="#about" onClick={closeMenu}>
            About
          </a>
        </li>
        <li>
          <Link to="/login" className="nav-btn-login" onClick={closeMenu}>
            Login
          </Link>
        </li>
        <li>
          <Link to="/register" className="nav-btn-register" onClick={closeMenu}>
            Register
          </Link>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;