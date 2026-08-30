import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";

function DoctorSidebar() {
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
        <span className="mobile-brand">🏥 Doctor Panel</span>
        <button
          className="mobile-hamburger-btn"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? "✕" : "☰ Menu"}
        </button>
      </div>

      {mobileOpen && <div className="sidebar-backdrop" onClick={closeMobile} />}

      <div className={`doctor-sidebar sidebar ${mobileOpen ? "sidebar-mobile-open" : ""}`}>
        <div className="sidebar-header">
          <h2 className="doctor-logo">🏥 Doctor Panel</h2>
          <button className="sidebar-close-btn" onClick={closeMobile} aria-label="Close menu">
            ✕
          </button>
        </div>

        <ul>
          <li>
            <Link to="/doctor" onClick={closeMobile}>Dashboard</Link>
          </li>
          <li>
            <Link to="/appointment" onClick={closeMobile}>Appointments</Link>
          </li>
          <li>
            <Link to="/prescription" onClick={closeMobile}>Prescriptions</Link>
          </li>
          <li>
            <Link to="/lab-tests" onClick={closeMobile}>Lab Tests</Link>
          </li>
          <li>
            <Link to="/lab-report" onClick={closeMobile}>Lab Reports</Link>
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

export default DoctorSidebar;