import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";

function BillingSidebar() {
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
        <span className="mobile-brand">💰 Billing</span>
        <button
          className="mobile-hamburger-btn"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? "✕" : "☰ Menu"}
        </button>
      </div>

      {mobileOpen && <div className="sidebar-backdrop" onClick={closeMobile} />}

      <div className={`billing-sidebar sidebar ${mobileOpen ? "sidebar-mobile-open" : ""}`}>
        <div className="sidebar-header">
          <h2>💰 Billing</h2>
          <button className="sidebar-close-btn" onClick={closeMobile} aria-label="Close menu">
            ✕
          </button>
        </div>

        <ul>
          <li>
            <Link to="/billing" onClick={closeMobile}>Dashboard</Link>
          </li>
          <li>
            <Link to="/payment" onClick={closeMobile}>Billing & Payment</Link>
          </li>
          <li>
            <Link to="/payment-history" onClick={closeMobile}>Payment History</Link>
          </li>
          <li>
            <Link to="/invoice" onClick={closeMobile}>Invoice</Link>
          </li>
          <li>
            <Link to="/patient" onClick={closeMobile}>Patients</Link>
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

export default BillingSidebar;
