import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";

function LaboratorySidebar() {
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
        <span className="mobile-brand">🧪 Laboratory</span>
        <button
          className="mobile-hamburger-btn"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? "✕" : "☰ Menu"}
        </button>
      </div>

      {mobileOpen && <div className="sidebar-backdrop" onClick={closeMobile} />}

      <div className={`laboratory-sidebar sidebar ${mobileOpen ? "sidebar-mobile-open" : ""}`}>
        <div className="sidebar-header">
          <h2>🧪 Laboratory</h2>
          <button className="sidebar-close-btn" onClick={closeMobile} aria-label="Close menu">
            ✕
          </button>
        </div>

        <ul>
          <li>
            <Link to="/laboratory" onClick={closeMobile}>Dashboard</Link>
          </li>
          <li>
            <Link to="/lab-tests" onClick={closeMobile}>Lab Test Requests</Link>
          </li>
          <li>
            <Link to="/lab-report" onClick={closeMobile}>Lab Reports</Link>
          </li>
          <li>
            <Link to="/patient" onClick={closeMobile}>Patients</Link>
          </li>
          <li>
            <Link to="/doctor" onClick={closeMobile}>Doctors</Link>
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

export default LaboratorySidebar;