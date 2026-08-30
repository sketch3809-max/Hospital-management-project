import { useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import "../styles/dashboard.css";

/**
 * Reusable dashboard layout with sidebar + topbar + content area.
 * @param {ReactNode} sidebar - Sidebar component
 * @param {ReactNode} topbar - Topbar component
 * @param {ReactNode} children - Main content
 * @param {string} role - User role for styling
 */
export default function DashboardLayout({ sidebar, topbar, children, role }) {
  const navigate = useNavigate();
  const { logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className={`dashboard ${role ? `${role}-dashboard` : ""}`}>
      <div className="dashboard-sidebar">{sidebar}</div>
      <div className="dashboard-main">
        <div className="dashboard-topbar">
          {topbar}
          <button className="logout-btn" onClick={handleLogout}>
            🚪 Logout
          </button>
        </div>
        <div className="dashboard-content">{children}</div>
      </div>
    </div>
  );
}
