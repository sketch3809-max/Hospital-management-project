import { Link, useNavigate } from "react-router-dom";
import { logout } from "../api/auth";

function BillingSidebar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="billing-sidebar">

      <h2>💰 Billing</h2>

      <ul>

        <li>
          <Link to="/billing">Dashboard</Link>
        </li>

        <li>
          <Link to="/payment">Billing & Payment</Link>
        </li>

        <li>
          <Link to="/payment-history">Payment History</Link>
        </li>

        <li>
          <Link to="/invoice">Invoice</Link>
        </li>

        <li>
          <Link to="/patient">Patients</Link>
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

export default BillingSidebar;
