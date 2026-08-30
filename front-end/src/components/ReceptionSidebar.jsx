import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";

function ReceptionSidebar() {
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
        <span className="mobile-brand">🏥 Reception</span>
        <button
          className="mobile-hamburger-btn"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? "✕" : "☰ Menu"}
        </button>
      </div>

      {mobileOpen && <div className="sidebar-backdrop" onClick={closeMobile} />}

      <div className={`reception-sidebar sidebar ${mobileOpen ? "sidebar-mobile-open" : ""}`}>
        <div className="sidebar-header">
          <h2>🏥 Reception</h2>
          <button className="sidebar-close-btn" onClick={closeMobile} aria-label="Close menu">
            ✕
          </button>
        </div>

        <ul>
          <li>
            <Link to="/reception" onClick={closeMobile}>Dashboard</Link>
          </li>
          <li>
            <Link to="/register-patient" onClick={closeMobile}>Register Patient</Link>
          </li>
          <li>
            <Link to="/appointment" onClick={closeMobile}>Appointments</Link>
          </li>
          <li>
            <Link to="/doctor" onClick={closeMobile}>Doctors</Link>
          </li>
          <li>
            <Link to="/lab-tests" onClick={closeMobile}>Lab Tests</Link>
          </li>
          <li>
            <Link to="/payment" onClick={closeMobile}>Billing</Link>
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

export default ReceptionSidebar;