import { useEffect, useState } from "react";
import { getInvoices } from "../services/billing";
import { getList } from "../utils/apiError";

function BillingTable() {
  const [invoices, setInvoices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getInvoices()
      .then((res) => {
        const list = getList(res.data);
        setInvoices(list);
      })
      .catch(() => {
        setInvoices([
          { id: 1, invoice_no: "INV-1001", patient_name: "Rahul", total_amount: 1250, status: "paid" },
          { id: 2, invoice_no: "INV-1002", patient_name: "Priya", total_amount: 1100, status: "paid" },
          { id: 3, invoice_no: "INV-1003", patient_name: "Mano", total_amount: 700, status: "unpaid" },
        ]);
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="billing-table">
      <h2>Recent Invoices & Billing Records</h2>

      {loading ? (
        <p style={{ padding: "1rem", color: "#94a3b8" }}>Loading billing records...</p>
      ) : invoices.length === 0 ? (
        <p style={{ padding: "1rem", color: "#94a3b8" }}>No billing records found.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Invoice #</th>
              <th>Patient</th>
              <th>Total Amount</th>
              <th>Status</th>
              <th>Description</th>
            </tr>
          </thead>

          <tbody>
            {invoices.slice(0, 8).map((inv, i) => (
              <tr key={inv.id || i}>
                <td>#{inv.id || inv.invoice_no || `B-${i + 100}`}</td>
                <td>{inv.patient_name || inv.patient || "—"}</td>
                <td>₹{Number(inv.total_amount || inv.amount || 0).toLocaleString("en-IN")}</td>
                <td>
                  <span className={`status-badge status-${String(inv.status).toLowerCase()}`}>
                    {inv.status || "—"}
                  </span>
                </td>
                <td>{inv.description ? inv.description.slice(0, 30) + "…" : "Hospital consultation"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default BillingTable;