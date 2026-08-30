import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthLayout from "../layouts/AuthLayout";
import ErrorMessage from "../components/ErrorMessage";
import SuccessMessage from "../components/SuccessMessage";
import PasswordInput from "../components/PasswordInput";
import { register } from "../services/auth";
import { getApiError } from "../utils/apiError";
import {
  required,
  isEmail,
  isPhone,
  minLength,
  passwordsMatch,
  firstError,
} from "../utils/validation";
import "../styles/register.css";

const ROLE_OPTIONS = [
  { label: "Patient", value: "patient" },
  { label: "Doctor", value: "doctor" },
  { label: "Receptionist", value: "receptionist" },
  { label: "Pharmacist", value: "pharmacist" },
  { label: "Lab Technician", value: "lab_technician" },
  { label: "Billing Staff", value: "billing_staff" },
  { label: "Admin", value: "admin" },
];

function Register() {
  const navigate = useNavigate();
  const [user, setUser] = useState({
    username: "",
    fullName: "",
    email: "",
    phone: "",
    role: "",
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleGeneratedPassword = (generatedPassword) => {
    setUser((prev) => ({
      ...prev,
      password: generatedPassword,
      confirmPassword: generatedPassword,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    const validationError = firstError({
      username: required(user.username, "Username"),
      fullName: required(user.fullName, "Full name"),
      email: isEmail(user.email),
      phone: isPhone(user.phone),
      role: required(user.role, "Role"),
      password: minLength(user.password, 6, "Password"),
      confirm: passwordsMatch(user.password, user.confirmPassword),
    });
    if (validationError) {
      setError(validationError);
      return;
    }

    const [firstName, ...rest] = user.fullName.trim().split(" ");
    const lastName = rest.join(" ");

    setLoading(true);
    try {
      await register({
        username: user.username,
        email: user.email,
        password: user.password,
        password2: user.confirmPassword,
        first_name: firstName || "",
        last_name: lastName || "",
        role: user.role,
        phone_number: user.phone,
      });
      setSuccess("Registration successful! Redirecting to login…");
      setTimeout(() => navigate("/login"), 1200);
    } catch (err) {
      setError(getApiError(err, "Registration failed. Please try again."));
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout title="Create Account" subtitle="Register for Hospital AI access">
      <div className="register-page" style={{ minHeight: "auto", padding: 0, background: "none" }}>
        <div className="register-box">
          <ErrorMessage message={error} onClose={() => setError("")} />
          <SuccessMessage message={success} onClose={() => setSuccess("")} />

          <form onSubmit={handleSubmit} noValidate>
            <input
              type="text"
              name="username"
              placeholder="Username"
              value={user.username}
              onChange={handleChange}
              required
            />
            <input
              type="text"
              name="fullName"
              placeholder="Full Name"
              value={user.fullName}
              onChange={handleChange}
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={user.email}
              onChange={handleChange}
              required
            />
            <input
              type="tel"
              name="phone"
              placeholder="Phone Number"
              value={user.phone}
              onChange={handleChange}
              required
            />
            <select name="role" value={user.role} onChange={handleChange} required>
              <option value="">Select Role</option>
              {ROLE_OPTIONS.map((r) => (
                <option key={r.value} value={r.value}>
                  {r.label}
                </option>
              ))}
            </select>

            {/* Password with Eye Icon, Generator & Requirements Checklist */}
            <PasswordInput
              name="password"
              placeholder="Password"
              value={user.password}
              onChange={handleChange}
              showRules={true}
              showGenerator={true}
              onGenerate={handleGeneratedPassword}
              required
            />

            {/* Confirm Password with Eye Icon & Match Status */}
            <PasswordInput
              name="confirmPassword"
              placeholder="Confirm Password"
              value={user.confirmPassword}
              onChange={handleChange}
              confirmValue={user.password}
              required
            />

            <button type="submit" disabled={loading}>
              {loading ? "Creating account…" : "Register"}
            </button>
          </form>
          <p>
            Already have an account? <Link to="/login">Login</Link>
          </p>
        </div>
      </div>
    </AuthLayout>
  );
}


export default Register;
