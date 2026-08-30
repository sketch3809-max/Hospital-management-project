import useAuth from "../hooks/useAuth";

function ReceptionTopbar() {
  const { user } = useAuth();
  const displayName =
    user?.first_name || user?.last_name
      ? `${user.first_name || ""} ${user.last_name || ""}`.trim()
      : user?.username || "Reception";

  return (
    <div className="reception-topbar">
      <div>
        <h1>Welcome {displayName} 👩‍💼</h1>
        <p>Manage patients and appointments efficiently.</p>
      </div>

      <div className="reception-profile">
        <span>👤 {displayName}</span>
      </div>
    </div>
  );
}

export default ReceptionTopbar;