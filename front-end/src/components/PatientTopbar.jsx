import useAuth from "../hooks/useAuth";

function PatientTopbar() {
  const { user } = useAuth();
  const displayName =
    user?.first_name || user?.last_name
      ? `${user.first_name || ""} ${user.last_name || ""}`.trim()
      : user?.username || "Patient";

  return (
    <div className="patient-topbar">
      <div>
        <h1>Welcome {displayName} 👨‍⚕️</h1>
        <p>Manage your appointments and health records.</p>
      </div>

      <div className="patient-profile">
        <span>👤 {displayName}</span>
      </div>
    </div>
  );
}

export default PatientTopbar;