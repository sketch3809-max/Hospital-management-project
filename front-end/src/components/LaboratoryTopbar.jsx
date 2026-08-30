import useAuth from "../hooks/useAuth";

function LaboratoryTopbar() {
  const { user } = useAuth();
  const displayName =
    user?.first_name || user?.last_name
      ? `${user.first_name || ""} ${user.last_name || ""}`.trim()
      : user?.username || "Lab Technician";

  return (
    <div className="laboratory-topbar">
      <div>
        <h1>Welcome {displayName} 🧪</h1>
        <p>Manage laboratory tests and reports efficiently.</p>
      </div>

      <div className="laboratory-profile">
        <span>👨‍🔬 {displayName}</span>
      </div>
    </div>
  );
}

export default LaboratoryTopbar;