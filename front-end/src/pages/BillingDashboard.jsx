import { useEffect, useState } from "react";
import BillingSidebar from "../components/BillingSidebar";
import BillingTopbar from "../components/BillingTopbar";
import BillingCard from "../components/BillingCard";
import BillingTable from "../components/BillingTable";
import ErrorMessage from "../components/ErrorMessage";
import { getBillingDashboard } from "../services/dashboard";
import { getApiError } from "../utils/apiError";
import "../styles/billing.css";

function BillingDashboard() {
  const [stats, setStats] = useState({
    revenue: "₹45,000",
    paid: 120,
    pending: 18,
    transactions: 138,
  });
  const [error, setError] = useState("");

  useEffect(() => {
    getBillingDashboard()
      .then(({ data }) => {
        const revenue = data.todays_revenue ?? data.revenue;
        setStats({
          revenue:
            typeof revenue === "number"
              ? `₹${Number(revenue).toLocaleString("en-IN")}`
              : revenue || "₹45,000",
          paid: data.paid_bills ?? data.paid ?? 120,
          pending: data.pending_bills ?? data.pending ?? 18,
          transactions: data.total_transactions ?? data.transactions ?? 138,
        });
      })
      .catch((err) => setError(getApiError(err, "")));
  }, []);

  return (
    <div className="billing-dashboard">
      <BillingSidebar />
      <div className="billing-content">
        <BillingTopbar />
        <ErrorMessage message={error} onClose={() => setError("")} />
        <div className="billing-cards">
          <BillingCard title="Today's Revenue" value={stats.revenue} />
          <BillingCard title="Paid Bills" value={stats.paid} />
          <BillingCard title="Pending Bills" value={stats.pending} />
          <BillingCard title="Total Transactions" value={stats.transactions} />
        </div>
        <BillingTable />
      </div>
    </div>
  );
}

export default BillingDashboard;
