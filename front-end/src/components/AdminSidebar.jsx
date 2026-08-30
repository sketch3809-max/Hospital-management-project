import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import Logo from "./Logo";

function AdminSidebar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();
  const { logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const closeMobile = () => setMobileOpen(false);

  return (
    <>
      <div className="mobile-sidebar-toggle-bar">
        <span className="mobile-brand"><Logo compact /></span>
        <button
          className="mobile-hamburger-btn"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? "✕" : "☰ Menu"}
        </button>
      </div>

      {mobileOpen && <div className="sidebar-backdrop" onClick={closeMobile} />}

      <div className={`admin-sidebar sidebar ${mobileOpen ? "sidebar-mobile-open" : ""}`}>
        <div className="sidebar-header">
          <div className="admin-logo">
            <Logo />
          </div>
          <button className="sidebar-close-btn" onClick={closeMobile} aria-label="Close menu">
            ✕
          </button>
        </div>

        <ul>
          <li>
            <Link to="/admin" onClick={closeMobile}>Dashboard</Link>
          </li>
          <li>
            <Link to="/doctor" onClick={closeMobile}>Doctors</Link>
          </li>
          <li>
            <Link to="/patient" onClick={closeMobile}>Patients</Link>
          </li>
          <li>
            <Link to="/appointment" onClick={closeMobile}>Appointments</Link>
          </li>
          <li>
            <Link to="/prescription" onClick={closeMobile}>Prescriptions</Link>
          </li>
          <li>
            <Link to="/laboratory" onClick={closeMobile}>Laboratory</Link>
          </li>
          <li>
            <Link to="/pharmacy" onClick={closeMobile}>Pharmacy</Link>
          </li>
          <li>
            <Link to="/billing" onClick={closeMobile}>Billing</Link>
          </li>
          <li>
            <Link to="/register-patient" onClick={closeMobile}>Register Patient</Link>
          </li>
          <li>
            <Link to="/ai-assistant" onClick={closeMobile}>AI Assistant</Link>
          </li>
          <li>
            <Link to="/profile" onClick={closeMobile}>Profile</Link>
          </li>
          <li>
            <button onClick={handleLogout} className="sidebar-logout-btn">
              🚪 Logout
            </button>
          </li>
        </ul>
      </div>
    </>
  );
}

export default AdminSidebar;
