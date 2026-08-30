import { Link, useNavigate } from "react-router-dom";
import { logout } from "../api/auth";

function LaboratorySidebar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="laboratory-sidebar">

      <h2>🧪 Laboratory</h2>

      <ul>

        <li>
          <Link to="/laboratory">Dashboard</Link>
        </li>

        <li>
          <Link to="/lab-tests">Lab Test Requests</Link>
        </li>

        <li>
          <Link to="/lab-report">Lab Reports</Link>
        </li>

        <li>
          <Link to="/patient">Patients</Link>
        </li>

        <li>
          <Link to="/doctor">Doctors</Link>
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

export default LaboratorySidebar;