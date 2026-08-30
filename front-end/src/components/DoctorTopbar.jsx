import useAuth from "../hooks/useAuth";

function DoctorTopbar() {
  const { user } = useAuth();
  const rawName =
    user?.first_name || user?.last_name
      ? `${user.first_name || ""} ${user.last_name || ""}`.trim()
      : user?.username || "Doctor";
  const displayName = rawName.toLowerCase().startsWith("dr") ? rawName : `Dr. ${rawName}`;

  return (
    <div className="doctor-topbar" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <div>
        <h1>Welcome {displayName} 👨‍⚕️</h1>
        <p style={{ color: "#64748b", marginTop: "4px" }}>Have a great day!</p>
      </div>

      <div className="doctor-profile" style={{ background: "white", padding: "10px 20px", borderRadius: "10px", fontWeight: "bold", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}>
        <span>👤 {displayName}</span>
      </div>
    </div>
  );
}

export default DoctorTopbar;