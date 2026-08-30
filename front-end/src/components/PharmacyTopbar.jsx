import useAuth from "../hooks/useAuth";

function PharmacyTopbar() {
  const { user } = useAuth();
  const displayName =
    user?.first_name || user?.last_name
      ? `${user.first_name || ""} ${user.last_name || ""}`.trim()
      : user?.username || "Pharmacist";

  return (
    <div className="pharmacy-topbar">
      <div>
        <h1>Welcome {displayName} 💊</h1>
        <p>Manage medicines, inventory and prescriptions efficiently.</p>
      </div>

      <div className="pharmacy-profile">
        <span>👨‍⚕️ {displayName}</span>
      </div>
    </div>
  );
}

export default PharmacyTopbar;