import { useState } from "react";
import { useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";

function PatientSidebar({ activeTab = "dashboard", onSelectTab }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();
  const { logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const closeMobile = () => setMobileOpen(false);

  const handleItemClick = (tabKey, e) => {
    e.preventDefault();
    closeMobile();
    if (onSelectTab) {
      onSelectTab(tabKey);
    } else {
      navigate(`/patient?tab=${tabKey}`);
    }
  };

  const menuItems = [
    { key: "dashboard", label: "Dashboard", icon: "📊" },
    { key: "appointment", label: "Book Appointment", icon: "📅" },
    { key: "prescriptions", label: "Prescriptions", icon: "💊" },
    { key: "lab-reports", label: "Lab Reports", icon: "🧪" },
    { key: "billing", label: "Billing", icon: "💳" },
    { key: "payment-history", label: "Payment History", icon: "📜" },
    { key: "ai-assistant", label: "AI Assistant", icon: "🤖" },
    { key: "profile", label: "Profile", icon: "👤" },
  ];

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
          {menuItems.map((item) => (
            <li key={item.key}>
              <a
                href={`#${item.key}`}
                className={activeTab === item.key ? "active" : ""}
                onClick={(e) => handleItemClick(item.key, e)}
              >
                <span className="sidebar-item-icon">{item.icon}</span>{" "}
                <span className="sidebar-item-label">{item.label}</span>
              </a>
            </li>
          ))}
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