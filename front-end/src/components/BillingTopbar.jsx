import useAuth from "../hooks/useAuth";

function BillingTopbar() {
  const { user } = useAuth();
  const displayName =
    user?.first_name || user?.last_name
      ? `${user.first_name || ""} ${user.last_name || ""}`.trim()
      : user?.username || "Billing Staff";

  return (
    <div className="billing-topbar">
      <div>
        <h1>Welcome {displayName} 💰</h1>
        <p>Manage invoices and payments efficiently.</p>
      </div>

      <div className="billing-profile">
        <span>👩‍💼 {displayName}</span>
      </div>
    </div>
  );
}

export default BillingTopbar;