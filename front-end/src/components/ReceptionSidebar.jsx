import { Link, useNavigate } from "react-router-dom";
import { logout } from "../api/auth";

function ReceptionSidebar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="reception-sidebar">

      <h2>🏥 Reception</h2>

      <ul>

        <li>
          <Link to="/reception">Dashboard</Link>
        </li>

        <li>
          <Link to="/register-patient">Register Patient</Link>
        </li>

        <li>
          <Link to="/appointment">Appointments</Link>
        </li>

        <li>
          <Link to="/doctor">Doctors</Link>
        </li>

        <li>
          <Link to="/lab-tests">Lab Tests</Link>
        </li>

        <li>
          <Link to="/payment">Billing</Link>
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

export default ReceptionSidebar;