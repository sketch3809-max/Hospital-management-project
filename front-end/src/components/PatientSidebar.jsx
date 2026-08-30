import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";

function PatientSidebar() {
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
        <span className="mobile-brand">🏥 Patient Panel</span>
        <button
          className="mobile-hamburger-btn"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? "✕" : "☰ Menu"}
        </button>
      </div>

      {mobileOpen && <div className="sidebar-backdrop" onClick={closeMobile} />}

      <div className={`patient-sidebar sidebar ${mobileOpen ? "sidebar-mobile-open" : ""}`}>
        <div className="sidebar-header">
          <h2>🏥 Patient Panel</h2>
          <button className="sidebar-close-btn" onClick={closeMobile} aria-label="Close menu">
            ✕
          </button>
        </div>

        <ul>
          <li>
            <Link to="/patient" onClick={closeMobile}>Dashboard</Link>
          </li>
          <li>
            <Link to="/appointment" onClick={closeMobile}>Book Appointment</Link>
          </li>
          <li>
            <Link to="/prescription" onClick={closeMobile}>Prescriptions</Link>
          </li>
          <li>
            <Link to="/lab-report" onClick={closeMobile}>Lab Reports</Link>
          </li>
          <li>
            <Link to="/payment" onClick={closeMobile}>Billing</Link>
          </li>
          <li>
            <Link to="/payment-history" onClick={closeMobile}>Payment History</Link>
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

export default PatientSidebar;