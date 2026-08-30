import { useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import "../styles/unauthorized.css";

const ROLE_DASHBOARDS = {
  admin: { path: "/admin", label: "Admin Dashboard" },
  doctor: { path: "/doctor", label: "Doctor Dashboard" },
  patient: { path: "/patient", label: "Patient Dashboard" },
  receptionist: { path: "/reception", label: "Reception Dashboard" },
  pharmacist: { path: "/pharmacy", label: "Pharmacy Dashboard" },
  lab_technician: { path: "/laboratory", label: "Laboratory Dashboard" },
  billing_staff: { path: "/billing", label: "Billing Dashboard" },
};

function Unauthorized() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleSwitchAccount = () => {
    logout();
    navigate("/login");
  };

  const userDashboard = user?.role ? ROLE_DASHBOARDS[user.role] : null;

  return (
    <div className="unauthorized-container">
      <div className="unauthorized-card">
        <div className="unauthorized-icon">🚫</div>
        <h1>Access Denied</h1>
        <p>
          You don't have permission to access this page. This route is restricted based on user roles.
        </p>

        {user && (
          <div className="unauthorized-user-badge">
            <span>Logged in as: <strong>{user.username}</strong></span>
            <span className="role-tag">Role: <strong>{user.role}</strong></span>
          </div>
        )}

        <div className="unauthorized-actions">
          {userDashboard && (
            <button
              onClick={() => navigate(userDashboard.path)}
              className="primary-btn"
            >
              Go to {userDashboard.label}
            </button>
          )}
          <button onClick={handleSwitchAccount} className="secondary">
            Switch Account
          </button>
          <button onClick={() => navigate(-1)} className="outline-btn">
            Go Back
          </button>
        </div>
      </div>
    </div>
  );
}

export default Unauthorized;
