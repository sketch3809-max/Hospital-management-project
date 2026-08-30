import useAuth from "../hooks/useAuth";

function AdminTopbar() {
  const { user } = useAuth();
  const displayName =
    user?.first_name || user?.last_name
      ? `${user.first_name || ""} ${user.last_name || ""}`.trim()
      : user?.username || "Admin";

  return (
    <div className="admin-topbar">
      <div>
        <h1>Welcome {displayName} 👨‍💼</h1>
        <p>Manage your hospital efficiently.</p>
      </div>
      <div className="admin-profile">
        <span>👤 {displayName}</span>
      </div>
    </div>
  );
}

export default AdminTopbar;

