import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import AuthLayout from "../layouts/AuthLayout";
import ErrorMessage from "../components/ErrorMessage";
import PasswordInput from "../components/PasswordInput";
import useAuth from "../hooks/useAuth";
import { getApiError } from "../utils/apiError";
import { required, firstError } from "../utils/validation";
import "../styles/login.css";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const validationError = firstError({
      username: required(username, "Username"),
      password: required(password, "Password"),
    });
    if (validationError) {
      setError(validationError);
      return;
    }

    setLoading(true);
    try {
      const user = await login(username, password);
      const roleHome = {
        admin: "/admin",
        doctor: "/doctor",
        patient: "/patient",
        receptionist: "/reception",
        pharmacist: "/pharmacy",
        lab_technician: "/laboratory",
        billing_staff: "/billing",
      };
      navigate(roleHome[user.role] || "/");
    } catch (err) {
      setError(getApiError(err, "Login failed. Check your username and password."));
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout title="Log in" subtitle="Access your hospital dashboard">
      <div className="login-container" style={{ minHeight: "auto", padding: 0, background: "none" }}>
        <div className="login-card">
          <ErrorMessage message={error} onClose={() => setError("")} />

          <form onSubmit={handleSubmit} noValidate>
            <input
              type="text"
              placeholder="Username or Email"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              autoComplete="username"
              required
            />

            <PasswordInput
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              required
            />

            <button type="submit" disabled={loading}>
              {loading ? "Logging in…" : "Log in"}
            </button>
          </form>


          <p>
            Don&apos;t have an account? <Link to="/register">Register</Link>
          </p>
        </div>
      </div>
    </AuthLayout>
  );
}
