import { Link, useNavigate } from "react-router-dom";
import { logout } from "../api/auth";

function AdminSidebar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="admin-sidebar">
      <h2 className="admin-logo">🏥 Hospital AI</h2>

      <ul>
        <li>
          <Link to="/admin">Dashboard</Link>
        </li>
        <li>
          <Link to="/doctor">Doctors</Link>
        </li>
        <li>
          <Link to="/patient">Patients</Link>
        </li>
        <li>
          <Link to="/appointment">Appointments</Link>
        </li>
        <li>
          <Link to="/prescription">Prescriptions</Link>
        </li>
        <li>
          <Link to="/laboratory">Laboratory</Link>
        </li>
        <li>
          <Link to="/pharmacy">Pharmacy</Link>
        </li>
        <li>
          <Link to="/billing">Billing</Link>
        </li>
        <li>
          <Link to="/register-patient">Register Patient</Link>
        </li>
        <li>
          <Link to="/ai-assistant">AI Assistant</Link>
        </li>
        <li>
          <Link to="/profile">Profile</Link>
        </li>
        <li>
          <button onClick={handleLogout} className="sidebar-logout-btn">
            🚪 Logout
          </button>
        </li>
      </ul>
    </div>
  );
}

export default AdminSidebar;
