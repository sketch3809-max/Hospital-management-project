import { useEffect, useState } from "react";
import ErrorMessage from "../components/ErrorMessage";
import SuccessMessage from "../components/SuccessMessage";
import LoadingSpinner from "../components/LoadingSpinner";
import PasswordInput from "../components/PasswordInput";
import { getProfile, updateProfile, changePassword } from "../services/profile";
import useAuth from "../hooks/useAuth";
import { getApiError } from "../utils/apiError";
import {
  required,
  isEmail,
  isPhone,
  passwordsMatch,
  minLength,
  firstError,
} from "../utils/validation";
import "../styles/profile.css";

function ProfileSettings() {
  const { user, updateUser } = useAuth();
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });
  const [bootLoading, setBootLoading] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    async function load() {
      try {
        const { data } = await getProfile();
        const fullName =
          data.full_name ||
          [data.first_name, data.last_name].filter(Boolean).join(" ") ||
          user?.username ||
          "";
        setForm((prev) => ({
          ...prev,
          fullName,
          email: data.email || "",
          phone: data.phone_number || data.phone || "",
        }));
      } catch {
        if (user) {
          setForm((prev) => ({
            ...prev,
            fullName:
              [user.first_name, user.last_name].filter(Boolean).join(" ") ||
              user.username ||
              "",
            email: user.email || "",
            phone: user.phone_number || "",
          }));
        }
      } finally {
        setBootLoading(false);
      }
    }
    load();
  }, [user]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleGeneratedPassword = (generatedPassword) => {
    setForm((prev) => ({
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
      fullName: required(form.fullName, "Full name"),
      email: isEmail(form.email),
      phone: isPhone(form.phone),
      password:
        form.password || form.confirmPassword
          ? minLength(form.password, 6, "Password")
          : "",
      confirm:
        form.password || form.confirmPassword
          ? passwordsMatch(form.password, form.confirmPassword)
          : "",
    });
    if (validationError) {
      setError(validationError);
      return;
    }

    const [firstName, ...rest] = form.fullName.trim().split(" ");
    const lastName = rest.join(" ");

    setLoading(true);
    try {
      const { data } = await updateProfile({
        first_name: firstName || "",
        last_name: lastName || "",
        email: form.email,
        phone_number: form.phone,
      });

      if (form.password) {
        await changePassword({
          new_password: form.password,
          confirm_password: form.confirmPassword,
        });
      }

      if (updateUser) updateUser({ ...user, ...data });
      setSuccess("Profile updated successfully!");
      setForm((prev) => ({ ...prev, password: "", confirmPassword: "" }));
    } catch (err) {
      setError(getApiError(err, "Could not update profile."));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="profile-container">
      <div className="profile-card">
        <h1>Profile & Settings</h1>
        <ErrorMessage message={error} onClose={() => setError("")} />
        <SuccessMessage message={success} onClose={() => setSuccess("")} />
        {bootLoading && <LoadingSpinner message="Loading profile…" />}

        <form onSubmit={handleSubmit} noValidate>
          <label>Full Name</label>
          <input
            type="text"
            name="fullName"
            placeholder="Enter Full Name"
            value={form.fullName}
            onChange={handleChange}
            required
          />

          <label>Email</label>
          <input
            type="email"
            name="email"
            placeholder="Enter Email"
            value={form.email}
            onChange={handleChange}
            required
          />

          <label>Phone Number</label>
          <input
            type="tel"
            name="phone"
            placeholder="Enter Phone Number"
            value={form.phone}
            onChange={handleChange}
            required
          />

          <label>New Password (optional)</label>
          <PasswordInput
            name="password"
            placeholder="Enter New Password"
            value={form.password}
            onChange={handleChange}
            showRules={true}
            showGenerator={true}
            onGenerate={handleGeneratedPassword}
          />

          <label>Confirm New Password</label>
          <PasswordInput
            name="confirmPassword"
            placeholder="Confirm New Password"
            value={form.confirmPassword}
            onChange={handleChange}
            confirmValue={form.password}
          />

          <button type="submit" disabled={loading}>
            {loading ? "Saving…" : "Save Changes"}
          </button>
        </form>
      </div>
    </div>
  );
}


export default ProfileSettings;
