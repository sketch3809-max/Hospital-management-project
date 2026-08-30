function BillingCard({ title, value }) {
  return (
    <div className="billing-card">

      <h3>{title}</h3>

      <h2>{value}</h2>

    </div>
  );
}

export default BillingCard;