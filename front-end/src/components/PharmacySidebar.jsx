import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";

function PharmacySidebar() {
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
        <span className="mobile-brand">💊 Pharmacy</span>
        <button
          className="mobile-hamburger-btn"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? "✕" : "☰ Menu"}
        </button>
      </div>

      {mobileOpen && <div className="sidebar-backdrop" onClick={closeMobile} />}

      <div className={`pharmacy-sidebar sidebar ${mobileOpen ? "sidebar-mobile-open" : ""}`}>
        <div className="sidebar-header">
          <h2>💊 Pharmacy</h2>
          <button className="sidebar-close-btn" onClick={closeMobile} aria-label="Close menu">
            ✕
          </button>
        </div>

        <ul>
          <li>
            <Link to="/pharmacy" onClick={closeMobile}>Dashboard</Link>
          </li>
          <li>
            <Link to="/medicine-stock" onClick={closeMobile}>Medicine Stock</Link>
          </li>
          <li>
            <Link to="/medicine-issue" onClick={closeMobile}>Medicine Issue</Link>
          </li>
          <li>
            <Link to="/inventory" onClick={closeMobile}>Pharmacy Inventory</Link>
          </li>
          <li>
            <Link to="/prescription" onClick={closeMobile}>Prescriptions</Link>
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

export default PharmacySidebar;
