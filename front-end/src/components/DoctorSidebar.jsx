import { Link, useNavigate } from "react-router-dom";
import { logout } from "../api/auth";

function DoctorSidebar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="doctor-sidebar">

      <h2 className="doctor-logo">
        🏥 Doctor Panel
      </h2>

      <ul>

        <li>
          <Link to="/doctor">
            Dashboard
          </Link>
        </li>

        <li>
          <Link to="/appointment">
            Appointments
          </Link>
        </li>

        <li>
          <Link to="/prescription">
            Prescriptions
          </Link>
        </li>

        <li>
          <Link to="/lab-tests">
            Lab Tests
          </Link>
        </li>

        <li>
          <Link to="/lab-report">
            Lab Reports
          </Link>
        </li>

        <li>
          <Link to="/ai-assistant">
            AI Assistant
          </Link>
        </li>

        <li>
          <Link to="/profile">
            Profile
          </Link>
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

export default DoctorSidebar;