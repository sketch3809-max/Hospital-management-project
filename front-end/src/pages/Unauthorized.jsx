import { useNavigate } from "react-router-dom";
import "../styles/unauthorized.css";

function Unauthorized() {
  const navigate = useNavigate();

  return (
    <div className="unauthorized-container">
      <div className="unauthorized-card">
        <div className="unauthorized-icon">🚫</div>
        <h1>Access Denied</h1>
        <p>
          You don't have permission to access this page. Please contact your
          administrator if you believe this is an error.
        </p>
        <div className="unauthorized-actions">
          <button onClick={() => navigate("/login")}>Go to Login</button>
          <button onClick={() => navigate(-1)} className="secondary">
            Go Back
          </button>
        </div>
      </div>
    </div>
  );
}

export default Unauthorized;
