import { Link, useNavigate } from "react-router-dom";
import { logout } from "../api/auth";

function PharmacySidebar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="pharmacy-sidebar">

      <h2>💊 Pharmacy</h2>

      <ul>

        <li>
          <Link to="/pharmacy">Dashboard</Link>
        </li>

        <li>
          <Link to="/medicine-stock">Medicine Stock</Link>
        </li>

        <li>
          <Link to="/medicine-issue">Medicine Issue</Link>
        </li>

        <li>
          <Link to="/inventory">Pharmacy Inventory</Link>
        </li>

        <li>
          <Link to="/prescription">Prescriptions</Link>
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

export default PharmacySidebar;
