import { Link, useNavigate } from "react-router-dom";
import { logout } from "../api/auth";

function PatientSidebar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="patient-sidebar">

      <h2>🏥 Patient Panel</h2>

      <ul>

        <li>
          <Link to="/patient">Dashboard</Link>
        </li>

        <li>
          <Link to="/appointment">Book Appointment</Link>
        </li>

        <li>
          <Link to="/prescription">Prescriptions</Link>
        </li>

        <li>
          <Link to="/lab-report">Lab Reports</Link>
        </li>

        <li>
          <Link to="/payment">Billing</Link>
        </li>

        <li>
          <Link to="/payment-history">Payment History</Link>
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

export default PatientSidebar;